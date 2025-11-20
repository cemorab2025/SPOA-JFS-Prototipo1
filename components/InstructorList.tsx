import React from 'react';
import { Instructor } from '../types';
import { Search, Filter, MoreHorizontal, BadgeCheck } from 'lucide-react';

interface InstructorListProps {
  instructors: Instructor[];
}

const InstructorList: React.FC<InstructorListProps> = ({ instructors }) => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h2 className="text-3xl font-bold text-white">Gestión de Talento</h2>
            <p className="text-slate-400">Instructores habilitados para fin de semana</p>
        </div>
        <div className="flex gap-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                    type="text" 
                    placeholder="Buscar instructor..." 
                    className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-sena-accent/50 w-64"
                />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg hover:bg-slate-700 text-sm">
                <Filter size={18} />
                Filtros
            </button>
            <button className="px-4 py-2 bg-sena-accent text-black font-bold rounded-lg hover:bg-sena-accentHover text-sm shadow-[0_0_15px_rgba(0,224,255,0.3)]">
                + Nuevo Instructor
            </button>
        </div>
      </div>

      <div className="flex-1 bg-sena-panel rounded-xl border border-slate-700 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-800/50 text-slate-400 text-xs uppercase font-medium">
                    <tr>
                        <th className="p-4 border-b border-slate-700">Instructor</th>
                        <th className="p-4 border-b border-slate-700">Especialidad & Skills</th>
                        <th className="p-4 border-b border-slate-700">Disponibilidad</th>
                        <th className="p-4 border-b border-slate-700">Carga Horaria</th>
                        <th className="p-4 border-b border-slate-700 text-right">Acciones</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-700">
                    {instructors.map((inst) => (
                        <tr key={inst.id} className="hover:bg-slate-800/30 transition-colors group">
                            <td className="p-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-white font-bold border border-slate-600">
                                        {inst.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-medium text-white">{inst.name}</p>
                                        <p className="text-xs text-slate-500">{inst.email}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm text-slate-300 font-medium flex items-center gap-1">
                                        {inst.specialty}
                                        <BadgeCheck size={14} className="text-sena-accent" />
                                    </span>
                                    <div className="flex flex-wrap gap-1">
                                        {inst.skills.map((skill, idx) => (
                                            <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-800 border border-slate-600 text-slate-400">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </td>
                            <td className="p-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                    inst.availability === 'Available' 
                                        ? 'bg-green-500/10 text-green-400 border-green-500/20' 
                                        : inst.availability === 'Partial'
                                        ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                        : 'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                         inst.availability === 'Available' ? 'bg-green-500' : inst.availability === 'Partial' ? 'bg-yellow-500' : 'bg-red-500'
                                    }`}></span>
                                    {inst.availability === 'Available' ? 'Disponible' : inst.availability === 'Partial' ? 'Parcial' : 'No Disponible'}
                                </span>
                            </td>
                            <td className="p-4">
                                <div className="w-full max-w-[100px]">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-slate-400">{inst.hoursAssigned}h</span>
                                        <span className="text-slate-600">/ 20h</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full rounded-full ${inst.hoursAssigned > 18 ? 'bg-red-500' : 'bg-sena-accent'}`} 
                                            style={{ width: `${(inst.hoursAssigned / 20) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            </td>
                            <td className="p-4 text-right">
                                <button className="p-2 hover:bg-slate-700 rounded text-slate-500 hover:text-white transition-colors">
                                    <MoreHorizontal size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};

export default InstructorList;