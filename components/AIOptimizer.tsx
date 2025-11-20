import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Terminal, AlertCircle, Check, Loader2, Lock, RefreshCw } from 'lucide-react';
import { LogEntry } from '../types';

interface AIOptimizerProps {
  onOptimizationComplete: () => void;
}

const AIOptimizer: React.FC<AIOptimizerProps> = ({ onOptimizationComplete }) => {
  const [status, setStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [progress, setProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto scroll logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, { id: Date.now(), message, type, timestamp: new Date().toLocaleTimeString() }]);
  };

  const runOptimization = () => {
    if (status === 'running') return;
    setStatus('running');
    setLogs([]);
    setProgress(0);

    // Simulation Sequence
    const steps = [
      { t: 500, msg: 'Inicializando SPOA-JFS Core...', p: 5 },
      { t: 1200, msg: 'Conectando a base de datos de talento humano...', p: 10 },
      { t: 1800, msg: 'Analizando 45 instructores y 22 ambientes...', p: 20 },
      { t: 2500, msg: 'Detectando restricciones duras (Hard Constraints)...', p: 30 },
      { t: 3200, msg: 'ERROR: Conflicto encontrado en Torre Occidental 401 [Sábado 08:00].', type: 'error', p: 35 },
      { t: 4000, msg: 'Aplicando algoritmo genético para resolución...', p: 50 },
      { t: 4500, msg: 'Generación 1: Fitness 0.78 - Reasignando...', p: 60 },
      { t: 5000, msg: 'Generación 5: Fitness 0.92 - Optimizando rutas...', p: 75 },
      { t: 6000, msg: 'Validando polivalencia de instructores...', p: 85 },
      { t: 7000, msg: 'Resolución de conflictos completada.', type: 'success', p: 95 },
      { t: 8000, msg: 'Optimización Finalizada. Eficiencia del 98%.', type: 'success', p: 100 }
    ];

    let stepIndex = 0;

    const processStep = () => {
      if (stepIndex >= steps.length) {
        setStatus('completed');
        onOptimizationComplete();
        return;
      }

      const step = steps[stepIndex];
      setTimeout(() => {
        addLog(step.msg, step.type as any);
        setProgress(step.p);
        stepIndex++;
        processStep();
      }, step.t - (stepIndex > 0 ? steps[stepIndex - 1].t : 0));
    };

    processStep();
  };

  return (
    <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Control Panel */}
        <div className="bg-sena-panel border border-slate-700 rounded-xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Cpu size={120} />
          </div>
          
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-2">AI Optimizer <span className="text-sena-accent text-sm font-mono border border-sena-accent px-2 py-0.5 rounded ml-2">BETA v2.0</span></h2>
            <p className="text-slate-400 max-w-xl mb-8">
              El motor utiliza algoritmos heurísticos avanzados para asignar instructores, ambientes y horarios, maximizando la cobertura y minimizando conflictos.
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
                   {status === 'running' ? 'PROCESANDO...' : 'EJECUTAR OPTIMIZACIÓN'}
                 </span>
                 {/* Button glint effect */}
                 {status !== 'running' && <div className="absolute top-0 -left-full w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform skew-x-12 hover:animate-[shimmer_1s_infinite]"></div>}
              </button>
              
              {status === 'completed' && (
                 <div className="flex items-center gap-2 text-green-400 animate-fade-in">
                    <Check className="w-6 h-6 bg-green-500/20 rounded-full p-1" />
                    <span className="font-mono font-bold">Optimización Exitosa</span>
                 </div>
              )}
            </div>
          </div>
        </div>

        {/* Terminal Output */}
        <div className="flex-1 bg-black rounded-xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden font-mono text-sm relative">
           <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center">
              <div className="flex gap-2">
                 <div className="w-3 h-3 rounded-full bg-red-500"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <span className="text-slate-500 text-xs flex items-center gap-2"><Terminal size={12}/> console.log --watch</span>
           </div>
           
           <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-2 relative">
              {logs.length === 0 && status === 'idle' && (
                <div className="absolute inset-0 flex items-center justify-center text-slate-700">
                    <p>Esperando comando de ejecución...</p>
                </div>
              )}
              {logs.map((log) => (
                <div key={log.id} className="flex gap-3 animate-fade-in-up">
                    <span className="text-slate-600">[{log.timestamp}]</span>
                    <span className={`${
                        log.type === 'error' ? 'text-red-500' : 
                        log.type === 'success' ? 'text-green-400' : 
                        log.type === 'warning' ? 'text-yellow-400' : 'text-cyan-300'
                    }`}>
                        {log.type === 'error' && '✖ '}
                        {log.type === 'success' && '✔ '}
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
                        <span>Progreso General</span>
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
                    <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 text-center">
                         <div className="text-2xl font-bold text-white">{status === 'completed' ? '0' : '12'}</div>
                         <div className="text-xs text-slate-500 uppercase">Conflictos</div>
                    </div>
                     <div className="p-4 rounded-lg bg-slate-800/50 border border-slate-700 text-center">
                         <div className={`text-2xl font-bold ${status === 'completed' ? 'text-green-400' : 'text-slate-400'}`}>
                             {status === 'completed' ? '98%' : '65%'}
                         </div>
                         <div className="text-xs text-slate-500 uppercase">Eficiencia</div>
                    </div>
                </div>
            </div>
         </div>

         {/* Constraints List */}
         <div className="bg-sena-panel border border-slate-700 rounded-xl p-6 flex-1">
            <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Lock size={18} /> Restricciones Activas</h3>
            <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-sena-accent rounded-full"></div> Instructores con máx 20h/semana</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-sena-accent rounded-full"></div> No cruce de ambientes físicos</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-sena-accent rounded-full"></div> Prioridad Fichas de Terminación</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-sena-accent rounded-full"></div> Respetar Bloques de Almuerzo</li>
            </ul>
         </div>
      </div>
    </div>
  );
};

export default AIOptimizer;