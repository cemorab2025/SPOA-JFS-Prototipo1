import React, { useState } from 'react';
import { Instructor } from '../types';
import { Search, Filter, MoreHorizontal, BadgeCheck, X, Save, UserPlus } from 'lucide-react';

interface InstructorListProps {
  instructors: Instructor[];
  onAddInstructor: (instructor: Instructor) => void;
}

const InstructorList: React.FC<InstructorListProps> = ({ instructors, onAddInstructor }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    specialty: 'Inteligencia Artificial',
    skills: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newInstructor: Instructor = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        specialty: formData.specialty,
        skills: formData.skills.split(',').map(s => s.trim()),
        availability: 'Available',
        hoursAssigned: 0
    };
    onAddInstructor(newInstructor);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', specialty: 'Inteligencia Artificial', skills: '' }); // Reset
  };

  return (
    <div className="h-full flex flex-col relative">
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
            <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-sena-accent text-black font-bold rounded-lg hover:bg-sena-accentHover text-sm shadow-[0_0_15px_rgba(0,224,255,0.3)]"
            >
                <UserPlus size={18} />
                Nuevo Instructor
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

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
            <div className="bg-sena-panel w-full max-w-md rounded-xl border border-sena-accent/30 shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden">
                <div className="p-6 border-b border-slate-700 flex justify-between items-center bg-slate-800/50">
                    <h3 className="text-xl font-bold text-white">Registrar Instructor</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Nombre Completo</label>
                        <input 
                            required
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded px-4 py-3 text-white focus:border-sena-accent focus:outline-none focus:ring-1 focus:ring-sena-accent"
                            placeholder="Ej: Diana Trujillo"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Corporativo</label>
                        <input 
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded px-4 py-3 text-white focus:border-sena-accent focus:outline-none focus:ring-1 focus:ring-sena-accent"
                            placeholder="usuario@sena.edu.co"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Especialidad Principal</label>
                        <select 
                            name="specialty"
                            value={formData.specialty}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded px-4 py-3 text-white focus:border-sena-accent focus:outline-none focus:ring-1 focus:ring-sena-accent"
                        >
                            <option value="Inteligencia Artificial">Inteligencia Artificial</option>
                            <option value="Gestión Administrativa">Gestión Administrativa</option>
                            <option value="Desarrollo Web">Desarrollo Web</option>
                            <option value="Base de Datos">Base de Datos</option>
                            <option value="Inglés Técnico">Inglés Técnico</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Habilidades (Separadas por coma)</label>
                        <input 
                            name="skills"
                            value={formData.skills}
                            onChange={handleInputChange}
                            className="w-full bg-slate-900 border border-slate-700 rounded px-4 py-3 text-white focus:border-sena-accent focus:outline-none focus:ring-1 focus:ring-sena-accent"
                            placeholder="Ej: React, Python, Scrum"
                        />
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button 
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 py-3 rounded bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit"
                            className="flex-1 py-3 rounded bg-sena-accent text-black font-bold hover:bg-sena-accentHover transition-colors flex justify-center items-center gap-2"
                        >
                            <Save size={18} />
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default InstructorList;