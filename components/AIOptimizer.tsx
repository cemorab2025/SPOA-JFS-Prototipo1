import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Terminal, Check, Loader2, RefreshCw, Lock, AlertTriangle } from 'lucide-react';
import { LogEntry, OnOptimizationComplete, ScheduleBlock, ProgramRequest, Instructor, Environment } from '../types';
import { MOCK_INSTRUCTORS, MOCK_ENVIRONMENTS, UNASSIGNED_PROGRAMS } from '../constants';

interface AIOptimizerProps {
  currentSchedule: ScheduleBlock[];
  onOptimizationComplete: OnOptimizationComplete;
}

const AIOptimizer: React.FC<AIOptimizerProps> = ({ currentSchedule, onOptimizationComplete }) => {
  const [status, setStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState({ conflicts: 0, assigned: 0, failed: 0 });
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, { id: Date.now(), message, type, timestamp: new Date().toLocaleTimeString() }]);
  };

  // --- HELPER FUNCTIONS FOR ALGORITHM ---

  // Check if a time range overlaps with an existing block
  const isOverlapping = (start1: number, end1: number, start2: number, end2: number) => {
    return Math.max(start1, start2) < Math.min(end1, end2);
  };

  const parseTime = (time: string) => parseInt(time.split(':')[0]);

  const checkCollision = (
    scheduleToCheck: ScheduleBlock[],
    day: 'Saturday' | 'Sunday',
    startHour: number,
    endHour: number,
    resourceId: string, // Instructor ID or Environment ID
    resourceType: 'instructor' | 'environment'
  ): boolean => {
    return scheduleToCheck.some(block => {
      if (block.day !== day) return false;
      const blockStart = parseTime(block.startTime);
      const blockEnd = parseTime(block.endTime);
      
      const isTimeConflict = isOverlapping(startHour, endHour, blockStart, blockEnd);
      
      if (resourceType === 'instructor') {
        return isTimeConflict && block.instructorId === resourceId;
      } else {
        return isTimeConflict && block.environmentId === resourceId;
      }
    });
  };

  // --- MAIN ALGORITHM ---

  const runOptimization = async () => {
    if (status === 'running') return;
    setStatus('running');
    setLogs([]);
    setProgress(0);
    setStats({ conflicts: 0, assigned: 0, failed: 0 });

    addLog("Inicializando SPOA-JFS Core Engine...", "info");
    await new Promise(r => setTimeout(r, 800));

    let tempSchedule = [...currentSchedule];
    let conflictsCount = 0;
    let assignedCount = 0;
    let failedCount = 0;

    // Define valid Time Slots (Simplified for prototype)
    const timeSlots = [
      { day: 'Saturday', start: 7, label: '07:00' },
      { day: 'Saturday', start: 12, label: '12:00' }, // Afternoon block
      { day: 'Sunday', start: 7, label: '07:00' },
      { day: 'Sunday', start: 12, label: '12:00' }
    ];

    const totalSteps = UNASSIGNED_PROGRAMS.length;

    // Iterate through requirements (Greedy Approach)
    for (let i = 0; i < UNASSIGNED_PROGRAMS.length; i++) {
      const req = UNASSIGNED_PROGRAMS[i];
      const progressPercent = Math.round(((i) / totalSteps) * 100);
      setProgress(progressPercent);
      
      addLog(`Procesando: ${req.programName}...`, "info");
      await new Promise(r => setTimeout(r, 600)); // Artificial delay for "Thinking"

      // 1. Find capable Instructor
      const instructor = MOCK_INSTRUCTORS.find(inst => inst.specialty === req.requiredSpecialty);

      if (!instructor) {
        addLog(`ERROR: No existe instructor para ${req.requiredSpecialty}`, "error");
        failedCount++;
        continue;
      }

      if (instructor.availability === 'Unavailable') {
        addLog(`CONFLICTO: Instructor ${instructor.name} marcado como NO DISPONIBLE.`, "warning");
        conflictsCount++;
        failedCount++;
        await new Promise(r => setTimeout(r, 400));
        continue;
      }

      // 2. Search for a Slot + Environment
      let assigned = false;

      // Try each time slot
      for (const slot of timeSlots) {
        const endHour = slot.start + req.durationHours;
        const endTimeStr = `${endHour}:00`.padStart(5, '0');
        
        // Check Instructor Availability in this slot
        const isInstructorBusy = checkCollision(tempSchedule, slot.day as any, slot.start, endHour, instructor.id, 'instructor');
        
        if (isInstructorBusy) {
           // Try next slot
           continue; 
        }

        // Find an available Environment
        const environment = MOCK_ENVIRONMENTS.find(env => {
           // Check if environment is free
           return !checkCollision(tempSchedule, slot.day as any, slot.start, endHour, env.id, 'environment');
           // In a real app, we would also check 'env.type' vs 'program requirement'
        });

        if (environment) {
           // SUCCESS: Create Block
           const newBlock: ScheduleBlock = {
             id: `auto-${Date.now()}-${i}`,
             day: slot.day as any,
             startTime: slot.label,
             endTime: endTimeStr,
             programId: req.id,
             programName: req.programName,
             instructorId: instructor.id,
             instructorName: instructor.name,
             environmentId: environment.id,
             environmentName: environment.name,
             color: getColorBySpecialty(req.requiredSpecialty)
           };

           tempSchedule.push(newBlock);
           addLog(`ASIGNADO: ${req.programName} -> ${slot.day} ${slot.label}`, "success");
           addLog(`   > Instructor: ${instructor.name}`, "info");
           addLog(`   > Ambiente: ${environment.name}`, "info");
           assigned = true;
           assignedCount++;
           break; // Stop looking for slots for this program
        }
      }

      if (!assigned) {
         addLog(`FALLO: No se encontró horario/ambiente disponible para ${req.programName}`, "error");
         failedCount++;
         conflictsCount++; // Count unassigned as a conflict of resources
      }
    }

    setProgress(100);
    setStats({ conflicts: conflictsCount, assigned: assignedCount, failed: failedCount });
    addLog(`PROCESO FINALIZADO. Asignados: ${assignedCount}, Fallidos: ${failedCount}`, "success");
    setStatus('completed');
    
    // Calculate final KPI
    const totalEfficiency = Math.round((assignedCount / UNASSIGNED_PROGRAMS.length) * 100);
    
    const newKPI: any = {
        conflicts: conflictsCount,
        efficiency: totalEfficiency,
        assignedInstructors: new Set(tempSchedule.map(s => s.instructorId)).size,
        totalInstructors: MOCK_INSTRUCTORS.length
    };

    // Delay slightly before showing final UI state
    await new Promise(r => setTimeout(r, 1000));
    onOptimizationComplete(tempSchedule, newKPI);
  };

  const getColorBySpecialty = (specialty: string) => {
    if (specialty.includes('Artificial')) return 'bg-purple-600';
    if (specialty.includes('Web')) return 'bg-blue-600';
    if (specialty.includes('Gestión')) return 'bg-orange-600';
    return 'bg-emerald-600';
  }

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Control Panel */}
        <div className="bg-sena-panel border border-slate-700 rounded-xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Cpu size={120} />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-2">AI Optimizer <span className="text-sena-accent text-sm font-mono border border-sena-accent px-2 py-0.5 rounded ml-2">CORE v2.1</span></h2>
            <p className="text-slate-400 max-w-xl mb-8">
              Algoritmo "Greedy First-Fit" con detección de colisiones en tiempo real. Asigna recursos basándose en especialidad, disponibilidad y capacidad locativa.
            </p>

            <div className="flex items-center gap-4">
              <button 
                onClick={runOptimization}
                disabled={status === 'running'}
                className={`
                  relative overflow-hidden px-8 py-4 rounded-lg font-bold text-lg tracking-wide transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,224,255,0.2)]
                  ${status === 'running' ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-sena-accent text-black hover:bg-white'}
                `}
              >
                 <span className="relative z-10 flex items-center gap-2">
                   {status === 'running' ? <Loader2 className="animate-spin" /> : <Cpu />}
                   {status === 'running' ? 'CALCULANDO...' : 'EJECUTAR ALGORITMO'}
                 </span>
                 {status !== 'running' && <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform skew-x-12 hover:animate-[shimmer_1s_infinite]"></div>}
              </button>
              
              {status === 'completed' && (
                 <div className="flex items-center gap-2 text-green-400 animate-fade-in">
                    <Check className="w-6 h-6 bg-green-500/20 rounded-full p-1" />
                    <span className="font-mono font-bold">Cálculo Completado</span>
                 </div>
              )}
            </div>
          </div>
        </div>

        {/* Terminal Output */}
        <div className="flex-1 bg-black rounded-xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden font-mono text-sm relative h-[400px]">
           <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
              <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-slate-500 text-xs flex items-center gap-2"><Terminal size={12}/> system.log --live</span>
           </div>
           
           <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-2 relative">
              {logs.length === 0 && status === 'idle' && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-700 flex-col gap-2">
                    <Lock size={24} />
                    <p>Sistema en espera. {UNASSIGNED_PROGRAMS.length} Fichas pendientes.</p>
                </div>
              )}
              {logs.map((log) => (
                <div key={log.id} className="flex gap-3 animate-fade-in-up items-start">
                    <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                    <span className={`${
                        log.type === 'error' ? 'text-red-500' : 
                        log.type === 'success' ? 'text-green-400' : 
                        log.type === 'warning' ? 'text-yellow-400' : 'text-cyan-300'
                    }`}>
                        {log.type === 'error' && '✖ '}
                        {log.type === 'success' && '✔ '}
                        {log.type === 'warning' && '⚠ '}
                        {log.message}
                    </span>
                </div>
              ))}
              {status === 'running' && (
                 <div className="w-2 h-4 bg-sena-accent animate-pulse ml-2 inline-block"></div>
              )}
           </div>
        </div>
      </div>

      <div className="flex flex-col gap-6">
         {/* Status Metrics */}
         <div className="bg-sena-panel border border-slate-700 rounded-xl p-6">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2"><RefreshCw size={18} className={status === 'running' ? 'animate-spin' : ''} /> Estado del Proceso</h3>
            
            <div className="space-y-6">
                <div>
                    <div className="flex justify-between text-sm text-slate-400 mb-2">
                        <span>Progreso de Lote</span>
                        <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-gradient-to-r from-sena-accent to-blue-600 transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className={`p-4 rounded-lg border text-center transition-colors ${stats.conflicts > 0 ? 'bg-red-900/20 border-red-500/50' : 'bg-slate-800/50 border-slate-700'}`}>
                         <div className={`text-2xl font-bold ${stats.conflicts > 0 ? 'text-red-500' : 'text-white'}`}>{stats.conflicts}</div>
                         <div className="text-xs text-slate-500 uppercase">Conflictos</div>
                    </div>
                     <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 text-center">
                         <div className="text-2xl font-bold text-green-400">
                             {stats.assigned} <span className="text-sm text-slate-500">/ {UNASSIGNED_PROGRAMS.length}</span>
                         </div>
                         <div className="text-xs text-slate-500 uppercase">Asignados</div>
                    </div>
                </div>
            </div>
         </div>

         {/* Unassigned Programs List (Before processing) */}
         <div className="bg-sena-panel border border-slate-700 rounded-xl p-6 flex-1 overflow-hidden flex flex-col">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Lock size={18} /> Cola de Procesamiento</h3>
            <div className="overflow-y-auto flex-1 pr-2 space-y-2">
                {UNASSIGNED_PROGRAMS.map((prog) => (
                    <div key={prog.id} className="p-3 rounded bg-slate-800 border border-slate-700 flex justify-between items-center text-sm">
                        <div>
                            <div className="text-white font-medium">{prog.programName}</div>
                            <div className="text-xs text-slate-500">{prog.requiredSpecialty}</div>
                        </div>
                        <div className="text-xs font-mono text-sena-accent">{prog.durationHours}h</div>
                    </div>
                ))}
            </div>
         </div>
      </div>
    </div>
  );
};

export default AIOptimizer;