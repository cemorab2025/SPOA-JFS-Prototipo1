import React from 'react';
import { Environment } from '../types';
import { Box, Power, Search, AlertOctagon, Monitor, Home, Users } from 'lucide-react';

interface EnvironmentListProps {
  environments: Environment[];
  onUpdateEnvironment: (updatedEnv: Environment) => void;
}

const EnvironmentList: React.FC<EnvironmentListProps> = ({ environments, onUpdateEnvironment }) => {
  
  const toggleStatus = (env: Environment) => {
    const newStatus = env.status === 'Available' ? 'Maintenance' : 'Available';
    onUpdateEnvironment({ ...env, status: newStatus });
  };

  const getIconByType = (type: string) => {
    switch(type) {
        case 'Computo': return <Monitor size={16} className="text-blue-400"/>;
        case 'Auditorio': return <Users size={16} className="text-purple-400"/>;
        default: return <Home size={16} className="text-slate-400"/>;
    }
  };

  return (
    <div className="h-full flex flex-col animate-fade-in">
      <div className="flex justify-between items-end mb-6">
        <div>
            <h2 className="text-3xl font-bold text-white">Infraestructura</h2>
            <p className="text-slate-400">Gestión de Ambientes Físicos</p>
        </div>
        <div className="flex gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                <input 
                    type="text" 
                    placeholder="Buscar ambiente..." 
                    className="bg-slate-800 border border-slate-700 text-white text-sm rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-sena-accent/50 w-64"
                />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-6">
        {environments.map((env) => (
            <div 
                key={env.id} 
                className={`relative p-6 rounded-xl border transition-all duration-300 group ${
                    env.status === 'Maintenance' 
                    ? 'bg-red-900/10 border-red-500/30' 
                    : 'bg-sena-panel border-slate-700 hover:border-sena-accent/50'
                }`}
            >
                {env.status === 'Maintenance' && (
                    <div className="absolute -right-6 top-4 bg-red-500 text-white text-[10px] font-bold px-8 py-1 rotate-45 shadow-lg">
                        MANTENIMIENTO
                    </div>
                )}

                <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-lg ${env.status === 'Maintenance' ? 'bg-red-500/20' : 'bg-slate-800'}`}>
                        <Box size={24} className={env.status === 'Maintenance' ? 'text-red-400' : 'text-sena-accent'} />
                    </div>
                    <button 
                        onClick={() => toggleStatus(env)}
                        className={`p-2 rounded-full transition-colors ${
                            env.status === 'Maintenance' 
                            ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' 
                            : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
                        }`}
                        title={env.status === 'Available' ? "Marcar Mantenimiento" : "Habilitar"}
                    >
                        <Power size={18} />
                    </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{env.name}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
                    {getIconByType(env.type)}
                    <span>{env.type}</span>
                    <span className="text-slate-600">•</span>
                    <span>Cap: {env.capacity}</span>
                </div>

                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-700/50">
                     <div className={`w-2 h-2 rounded-full ${env.status === 'Available' ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                     <span className={`text-xs font-mono ${env.status === 'Available' ? 'text-green-400' : 'text-red-400'}`}>
                        {env.status === 'Available' ? 'OPERATIVO' : 'FUERA DE SERVICIO'}
                     </span>
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default EnvironmentList;