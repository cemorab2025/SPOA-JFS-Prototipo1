import React, { useState, useRef } from 'react';
import { ScheduleBlock, Instructor } from '../types';
import { MapPin, User, Clock, AlertOctagon, Download, Filter, Info, FileBadge } from 'lucide-react';

interface ScheduleViewProps {
  schedule: ScheduleBlock[];
  instructors: Instructor[];
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ schedule, instructors }) => {
  const [filterInstructor, setFilterInstructor] = useState<string>('all');
  const [filterSite, setFilterSite] = useState<string>('all');
  const [hoveredBlock, setHoveredBlock] = useState<ScheduleBlock | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const printRef = useRef<HTMLDivElement>(null);

  const timeSlots = [
    '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  // --- HELPERS ---

  const getInstructorDetails = (id: string) => instructors.find(i => i.id === id);

  const handleMouseMove = (e: React.MouseEvent, block: ScheduleBlock) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoveredBlock(block);
    setMousePos({ 
      x: rect.right + 10, 
      y: rect.top 
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Parse "HH:MM" to float for comparison
  const parseTime = (t: string) => {
    const [h, m] = t.split(':').map(Number);
    return h + m / 60;
  };

  // Check for overlap with other blocks in the SAME list
  const isConflict = (currentBlock: ScheduleBlock, allBlocks: ScheduleBlock[]) => {
    const start = parseTime(currentBlock.startTime);
    const end = parseTime(currentBlock.endTime);

    return allBlocks.some(other => {
      if (other.id === currentBlock.id) return false;
      if (other.day !== currentBlock.day) return false;
      // Same Room OR Same Instructor
      if (other.environmentId !== currentBlock.environmentId && other.instructorId !== currentBlock.instructorId) return false;

      const otherStart = parseTime(other.startTime);
      const otherEnd = parseTime(other.endTime);

      return Math.max(start, otherStart) < Math.min(end, otherEnd);
    });
  };

  const getBlockStyle = (block: ScheduleBlock) => {
    const startHour = parseInt(block.startTime.split(':')[0]);
    const endHour = parseInt(block.endTime.split(':')[0]);
    const duration = endHour - startHour;
    // Start at 7am = row 1
    const startRow = startHour - 6; 
    
    return {
      gridRow: `${startRow} / span ${duration}`,
    };
  };

  // --- FILTERS ---

  const filteredSchedule = schedule.filter(block => {
    const matchesInstructor = filterInstructor === 'all' || block.instructorId === filterInstructor;
    // Mock Site Logic: env IDs starting with 'env1', 'env2', 'env3' are "Sede Central"
    const isCentral = ['env1', 'env2', 'env3'].includes(block.environmentId);
    const matchesSite = filterSite === 'all' 
      || (filterSite === 'central' && isCentral)
      || (filterSite === '52' && !isCentral);

    return matchesInstructor && matchesSite;
  });

  return (
    <div className="h-full flex flex-col animate-fade-in relative" ref={printRef}>
      
      {/* Global Print Styles */}
      <style>{`
        @media print {
            body { background: white !important; color: black !important; }
            aside, .no-print { display: none !important; }
            main { margin: 0 !important; padding: 0 !important; }
            .print-container { border: none !important; background: white !important; overflow: visible !important; }
            .print-header { display: none !important; }
            /* Force background colors in print */
            * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            .schedule-grid { page-break-inside: avoid; }
        }
      `}</style>

      {/* Header & Controls */}
      <div className="flex justify-between items-center mb-6 print-header">
        <div>
           <h2 className="text-3xl font-bold text-white">Programación Académica</h2>
           <p className="text-slate-400">Vista de Calendario Semanal</p>
        </div>
        <div className="flex gap-3 items-center bg-sena-panel p-2 rounded-lg border border-slate-700">
            <div className="flex items-center gap-2 px-2 border-r border-slate-600">
                <Filter size={16} className="text-sena-accent"/>
                <span className="text-xs font-bold uppercase text-slate-400">Filtros</span>
            </div>
            
            <select 
                value={filterSite}
                onChange={(e) => setFilterSite(e.target.value)}
                className="bg-slate-800 border border-slate-600 text-white rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-sena-accent outline-none"
            >
                <option value="all">Todas las Sedes</option>
                <option value="central">Sede Central (Torre)</option>
                <option value="52">Sede Calle 52</option>
            </select>

            <select 
                value={filterInstructor}
                onChange={(e) => setFilterInstructor(e.target.value)}
                className="bg-slate-800 border border-slate-600 text-white rounded px-3 py-1.5 text-xs focus:ring-1 focus:ring-sena-accent outline-none max-w-[150px]"
            >
                <option value="all">Todos los Instructores</option>
                {instructors.map(inst => (
                    <option key={inst.id} value={inst.id}>{inst.name}</option>
                ))}
            </select>

            <button 
                onClick={handlePrint}
                className="ml-2 bg-sena-accent text-black px-4 py-1.5 rounded font-bold text-xs flex items-center gap-2 hover:bg-white transition-colors"
            >
                <Download size={14} />
                Exportar PDF
            </button>
        </div>
      </div>

      {/* Scrollable Grid Container */}
      <div className="flex-1 overflow-auto bg-slate-900/50 rounded-xl border border-slate-700 p-4 print-container relative">
        <div className="grid grid-cols-2 gap-6 min-w-[800px] schedule-grid">
            
            {/* COLUMNS RENDERER */}
            {['Saturday', 'Sunday'].map((day) => (
                <div key={day} className="flex-1">
                    <h3 className="text-center text-sena-accent font-bold mb-4 sticky top-0 bg-slate-900 py-2 z-10 uppercase tracking-widest border-b border-slate-800 print:bg-white print:text-black print:border-black">
                        {day === 'Saturday' ? 'Sábado' : 'Domingo'}
                    </h3>
                    
                    <div className="grid grid-cols-[50px_1fr] gap-2">
                        {/* Time Labels */}
                        <div className="flex flex-col gap-12 pt-2"> 
                            {timeSlots.map(t => (
                                <div key={`${day}-${t}`} className="text-xs text-slate-500 font-mono h-12 text-right pr-2 relative print:text-black">
                                    {t}
                                    <span className="absolute right-0 top-2 w-2 h-[1px] bg-slate-700 print:bg-gray-300"></span>
                                </div>
                            ))}
                        </div>
                        
                        {/* Grid Area */}
                        <div className="relative bg-slate-800/30 rounded-lg border border-slate-700/50 grid grid-rows-[repeat(12,3rem)] p-1 print:bg-white print:border-gray-300">
                             {/* Grid Lines */}
                             {timeSlots.map((_, i) => (
                                 <div key={i} className="border-b border-slate-700/30 w-full absolute print:border-gray-200" style={{top: `${i * 3}rem`}}></div>
                             ))}

                             {/* Blocks */}
                             {filteredSchedule.filter(s => s.day === day).map(block => {
                                 const isConflictBlock = isConflict(block, filteredSchedule);
                                 return (
                                     <div 
                                        key={block.id}
                                        onMouseEnter={(e) => handleMouseMove(e, block)}
                                        onMouseLeave={() => setHoveredBlock(null)}
                                        className={`
                                            rounded p-2 relative overflow-hidden transition-all cursor-pointer group z-10
                                            ${isConflictBlock 
                                                ? 'bg-red-600/20 border-l-4 border-red-500 animate-pulse' 
                                                : `${block.color} bg-opacity-20 border-l-4 border-opacity-100 hover:bg-opacity-30 hover:scale-[1.02] hover:z-20 shadow-lg`
                                            }
                                            print:border print:bg-gray-100 print:text-black
                                        `}
                                        style={{
                                            ...getBlockStyle(block), 
                                            borderColor: isConflictBlock ? '#ef4444' : block.color.replace('bg-', 'border-')
                                        }}
                                     >
                                        {isConflictBlock && (
                                            <div className="absolute top-1 right-1 text-red-500 animate-bounce">
                                                <AlertOctagon size={14} />
                                            </div>
                                        )}
                                        <div className={`text-xs font-bold truncate mb-1 ${isConflictBlock ? 'text-red-400' : 'text-white print:text-black'}`}>
                                            {block.programName}
                                        </div>
                                        <div className="flex items-center gap-1 text-[10px] text-white/70 mb-0.5 print:text-gray-700">
                                            <User size={10} /> {block.instructorName}
                                        </div>
                                        <div className="flex items-center gap-1 text-[10px] text-white/70 print:text-gray-700">
                                            <MapPin size={10} /> {block.environmentName}
                                        </div>
                                     </div>
                                 );
                             })}
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* TOOLTIP PORTAL */}
      {hoveredBlock && (
        <div 
            className="fixed z-50 bg-slate-900/95 backdrop-blur-md border border-sena-accent/40 rounded-xl p-4 shadow-[0_0_30px_rgba(0,0,0,0.5)] w-72 animate-fade-in pointer-events-none"
            style={{ 
                left: Math.min(mousePos.x, window.innerWidth - 300), // Prevent overflow right
                top: Math.min(mousePos.y, window.innerHeight - 200)  // Prevent overflow bottom
            }}
        >
            <div className="flex items-start gap-3 mb-3 pb-3 border-b border-slate-700">
                <div className={`p-2 rounded-lg ${hoveredBlock.color} text-white`}>
                    <FileBadge size={20} />
                </div>
                <div>
                    <h4 className="text-white font-bold text-sm leading-tight">{hoveredBlock.programName}</h4>
                    <span className="text-[10px] font-mono text-sena-accent uppercase">ID: {hoveredBlock.programId}</span>
                </div>
            </div>
            
            <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock size={14} className="text-slate-500" />
                    <span>{hoveredBlock.startTime} - {hoveredBlock.endTime} ({hoveredBlock.day === 'Saturday' ? 'Sáb' : 'Dom'})</span>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-slate-300">
                    <MapPin size={14} className="text-slate-500" />
                    <span>{hoveredBlock.environmentName}</span>
                </div>

                <div className="bg-slate-800/50 rounded p-2 mt-2">
                    <div className="flex items-center gap-2 text-xs font-medium text-white mb-1">
                        <User size={14} className="text-sena-accent" />
                        {hoveredBlock.instructorName}
                    </div>
                    <p className="text-[10px] text-slate-400 pl-6">
                        {getInstructorDetails(hoveredBlock.instructorId)?.email || 'Correo no registrado'}
                    </p>
                    <p className="text-[10px] text-slate-400 pl-6">
                        Esp: {getInstructorDetails(hoveredBlock.instructorId)?.specialty}
                    </p>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-1 -bottom-1 w-3 h-3 border-b border-r border-sena-accent/50"></div>
            <div className="absolute -left-1 -top-1 w-3 h-3 border-t border-l border-sena-accent/50"></div>
        </div>
      )}
    </div>
  );
};

export default ScheduleView;