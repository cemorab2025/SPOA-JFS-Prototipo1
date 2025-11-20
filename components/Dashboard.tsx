import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle, CheckCircle, Users, Activity, Zap } from 'lucide-react';
import { KPIData } from '../types';

interface DashboardProps {
  kpiData: KPIData;
}

const Dashboard: React.FC<DashboardProps> = ({ kpiData }) => {
  
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h2 className="text-3xl font-bold text-white mb-1">Dashboard General</h2>
            <p className="text-slate-400">Centro de Gestión Administrativa - Jornada Fin de Semana</p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-xs font-mono text-green-400">SISTEMA ONLINE</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Conflicts Card */}
        <div className={`p-6 rounded-xl border ${kpiData.conflicts > 0 ? 'bg-red-900/10 border-red-500/30' : 'bg-sena-panel border-slate-700'} transition-all duration-300 relative overflow-hidden group`}>
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-lg ${kpiData.conflicts > 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
              {kpiData.conflicts > 0 ? <AlertTriangle size={24} /> : <CheckCircle size={24} />}
            </div>
            <span className={`text-xs font-bold px-2 py-1 rounded uppercase ${kpiData.conflicts > 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
               {kpiData.conflicts > 0 ? 'Crítico' : 'Óptimo'}
            </span>
          </div>
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Conflictos Detectados</h3>
          <p className={`text-4xl font-bold mt-2 ${kpiData.conflicts > 0 ? 'text-red-500' : 'text-white'}`}>{kpiData.conflicts}</p>
        </div>

        {/* Efficiency Card */}
        <div className="bg-sena-panel p-6 rounded-xl border border-slate-700 relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-24 h-24 bg-sena-accent/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110"></div>
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
              <Activity size={24} />
            </div>
          </div>
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Eficiencia de Ambientes</h3>
          <div className="flex items-baseline gap-2 mt-2">
             <p className="text-4xl font-bold text-white">{kpiData.efficiency}%</p>
             <span className="text-sm text-green-400">Capacidad total</span>
          </div>
          <div className="w-full bg-slate-700 h-1.5 mt-4 rounded-full overflow-hidden">
            <div className="bg-sena-accent h-full rounded-full transition-all duration-1000" style={{ width: `${kpiData.efficiency}%` }}></div>
          </div>
        </div>

         {/* Instructors Card */}
         <div className="bg-sena-panel p-6 rounded-xl border border-slate-700">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
              <Users size={24} />
            </div>
          </div>
          <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Instructores Asignados</h3>
          <div className="flex items-baseline gap-2 mt-2">
             <p className="text-4xl font-bold text-white">{kpiData.assignedInstructors} <span className="text-lg text-slate-500 font-normal">/ {kpiData.totalInstructors}</span></p>
          </div>
          <p className="text-xs text-slate-500 mt-2">Instructores programados este fin de semana</p>
        </div>

        {/* Quick Action AI */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-xl border border-sena-accent/20 flex flex-col justify-center items-center text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-sena-accent/5 animate-pulse"></div>
            <div className="p-3 rounded-full bg-sena-accent/10 mb-3 text-sena-accent">
                <Zap size={24} />
            </div>
            <h3 className="text-white font-bold text-lg mb-1 relative z-10">Motor de Optimización</h3>
            <p className="text-slate-400 text-xs mb-4 relative z-10">
                {kpiData.conflicts > 0 
                    ? `Se requieren acciones para resolver ${kpiData.conflicts} conflictos.` 
                    : 'El sistema opera sin conflictos actuales.'}
            </p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <div className="lg:col-span-2 bg-sena-panel p-6 rounded-xl border border-slate-700">
            <h3 className="text-white font-bold text-lg mb-6">Ocupación por Tipo de Ambiente</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={kpiData.occupancyData || []}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis dataKey="name" stroke="#94A3B8" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <YAxis stroke="#94A3B8" tick={{fontSize: 12}} axisLine={false} tickLine={false} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#1E293B', borderColor: '#334155', color: '#F8FAFC' }}
                            cursor={{fill: 'rgba(255,255,255,0.05)'}}
                        />
                        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                            {kpiData.occupancyData?.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00E0FF' : '#3B82F6'} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
        
        {/* Dynamic Alerts Panel */}
        <div className="bg-sena-panel p-6 rounded-xl border border-slate-700 flex flex-col">
             <h3 className="text-white font-bold text-lg mb-4">Alertas del Sistema</h3>
             
             <div className="space-y-3 overflow-y-auto flex-1 max-h-[300px] pr-2">
                {kpiData.alerts && kpiData.alerts.length > 0 ? (
                    kpiData.alerts.map((alert) => (
                        <div key={alert.id} className={`flex gap-3 items-start p-3 rounded border transition-colors ${
                            alert.severity === 'high' ? 'bg-red-900/10 border-red-500/30' : 'bg-slate-800 border-slate-700'
                        }`}>
                            <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${
                                alert.severity === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                            }`}></div>
                            <div>
                                <p className="text-sm text-white font-medium">{alert.title}</p>
                                <p className="text-xs text-slate-400">{alert.message}</p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500 py-8">
                        <CheckCircle size={40} className="mb-3 opacity-20" />
                        <p className="text-sm">No hay alertas activas</p>
                    </div>
                )}
             </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;