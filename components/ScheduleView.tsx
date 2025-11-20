import React from 'react';
import { ScheduleBlock } from '../types';
import { MapPin, User } from 'lucide-react';

interface ScheduleViewProps {
  schedule: ScheduleBlock[];
}

const ScheduleView: React.FC<ScheduleViewProps> = ({ schedule }) => {
  const timeSlots = [
    '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', 
    '13:00', '14:00', '15:00', '16:00', '17:00'
  ];

  const getBlockStyle = (block: ScheduleBlock) => {
    // Simple calculation to position blocks (mock logic for prototype)
    // In a real app, we'd parse start/end times to grid-row-start/end
    const startHour = parseInt(block.startTime.split(':')[0]);
    const endHour = parseInt(block.endTime.split(':')[0]);
    const duration = endHour - startHour;
    
    // Start at 7am = row 1
    const startRow = startHour - 6; 
    
    return {
      gridRow: `${startRow} / span ${duration}`,
    };
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h2 className="text-3xl font-bold text-white">Programación Fines de Semana</h2>
           <p className="text-slate-400">Vista Preliminar Generada</p>
        </div>
        <div className="flex gap-2">
            <select className="bg-slate-800 border border-slate-700 text-white rounded px-3 py-2 text-sm">
                <option>Sede Central</option>
                <option>Sede 52</option>
            </select>
            <button className="bg-sena-accent text-black px-4 py-2 rounded font-bold text-sm">Exportar PDF</button>
        </div>
      </div>

      <div className="flex-1 overflow-auto bg-slate-900/50 rounded-xl border border-slate-700 p-4">
        <div className="grid grid-cols-2 gap-6 min-w-[800px]">
            {/* Saturday Column */}
            <div>
                <h3 className="text-center text-sena-accent font-bold mb-4 sticky top-0 bg-slate-900 py-2 z-10 uppercase tracking-widest border-b border-slate-800">Sábado</h3>
                <div className="grid grid-cols-[60px_1fr] gap-2">
                    {/* Time Labels */}
                    <div className="flex flex-col gap-12 pt-2"> {/* Visual spacing approximation */}
                        {timeSlots.map(t => (
                            <div key={`sat-${t}`} className="text-xs text-slate-500 font-mono h-12 text-right pr-2 relative">
                                {t}
                                <span className="absolute right-0 top-2 w-2 h-[1px] bg-slate-700"></span>
                            </div>
                        ))}
                    </div>
                    
                    {/* Grid Area */}
                    <div className="relative bg-slate-800/30 rounded-lg border border-slate-700/50 grid grid-rows-[repeat(12,3rem)] p-1">
                         {/* Grid Lines */}
                         {timeSlots.map((_, i) => (
                             <div key={i} className="border-b border-slate-700/30 w-full absolute" style={{top: `${i * 3}rem`}}></div>
                         ))}

                         {/* Blocks */}
                         {schedule.filter(s => s.day === 'Saturday').map(block => (
                             <div 
                                key={block.id}
                                className={`${block.color} bg-opacity-20 border-l-4 border-opacity-100 rounded p-2 relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer group`}
                                style={{...getBlockStyle(block), borderColor: block.color.replace('bg-', 'border-')}}
                             >
                                <div className="text-xs font-bold text-white truncate mb-1">{block.programName}</div>
                                <div className="flex items-center gap-1 text-[10px] text-white/70 mb-0.5">
                                    <User size={10} /> {block.instructorName}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-white/70">
                                    <MapPin size={10} /> {block.environmentName}
                                </div>
                             </div>
                         ))}
                    </div>
                </div>
            </div>

            {/* Sunday Column */}
            <div>
                <h3 className="text-center text-sena-accent font-bold mb-4 sticky top-0 bg-slate-900 py-2 z-10 uppercase tracking-widest border-b border-slate-800">Domingo</h3>
                <div className="grid grid-cols-[60px_1fr] gap-2">
                    {/* Time Labels */}
                    <div className="flex flex-col gap-12 pt-2">
                         {timeSlots.map(t => (
                            <div key={`sun-${t}`} className="text-xs text-slate-500 font-mono h-12 text-right pr-2 relative">
                                {t}
                                <span className="absolute right-0 top-2 w-2 h-[1px] bg-slate-700"></span>
                            </div>
                        ))}
                    </div>
                    
                    {/* Grid Area */}
                    <div className="relative bg-slate-800/30 rounded-lg border border-slate-700/50 grid grid-rows-[repeat(12,3rem)] p-1">
                          {/* Grid Lines */}
                         {timeSlots.map((_, i) => (
                             <div key={i} className="border-b border-slate-700/30 w-full absolute" style={{top: `${i * 3}rem`}}></div>
                         ))}

                         {/* Blocks */}
                         {schedule.filter(s => s.day === 'Sunday').map(block => (
                             <div 
                                key={block.id}
                                className={`${block.color} bg-opacity-20 border-l-4 border-opacity-100 rounded p-2 relative overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer`}
                                style={{...getBlockStyle(block), borderColor: block.color.replace('bg-', 'border-')}}
                             >
                                <div className="text-xs font-bold text-white truncate mb-1">{block.programName}</div>
                                <div className="flex items-center gap-1 text-[10px] text-white/70 mb-0.5">
                                    <User size={10} /> {block.instructorName}
                                </div>
                                <div className="flex items-center gap-1 text-[10px] text-white/70">
                                    <MapPin size={10} /> {block.environmentName}
                                </div>
                             </div>
                         ))}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ScheduleView;