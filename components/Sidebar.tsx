import React from 'react';
import { LayoutDashboard, Users, Box, Cpu, Calendar, BookOpen, LogOut } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: ViewState.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard },
    { id: ViewState.INSTRUCTORS, label: 'Instructores', icon: Users },
    { id: ViewState.ENVIRONMENTS, label: 'Ambientes', icon: Box },
    { id: ViewState.SCHEDULE, label: 'Programación', icon: Calendar },
    { id: ViewState.AI_OPTIMIZER, label: 'AI Optimizer', icon: Cpu, highlight: true },
  ];

  return (
    <aside className="w-64 h-screen bg-sena-panel border-r border-slate-700 flex flex-col fixed left-0 top-0 z-20 transition-all duration-300">
      <div className="p-6 flex items-center gap-3 border-b border-slate-700">
        <div className="w-8 h-8 bg-sena-accent rounded-full flex items-center justify-center shadow-neon">
          <span className="text-black font-bold text-xs">S</span>
        </div>
        <div>
          <h1 className="text-lg font-bold text-white tracking-wider">SPOA-JFS</h1>
          <p className="text-[10px] text-sena-accent tracking-widest uppercase">CGA - SENA</p>
        </div>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-2">
        <div className="mb-6">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Principal</p>
            {menuItems.slice(0, 4).map((item) => (
            <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                currentView === item.id
                    ? 'bg-sena-accent/10 text-sena-accent border-l-4 border-sena-accent'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
                <item.icon size={20} className={currentView === item.id ? 'text-sena-accent' : 'text-slate-500 group-hover:text-white'} />
                <span className="font-medium">{item.label}</span>
            </button>
            ))}
        </div>
        
        <div>
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Herramientas</p>
             <button
                onClick={() => setView(ViewState.AI_OPTIMIZER)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group relative overflow-hidden ${
                currentView === ViewState.AI_OPTIMIZER
                    ? 'bg-gradient-to-r from-purple-900/50 to-blue-900/50 text-white border border-sena-accent/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
            >
                {/* Animated glow for AI button */}
                {currentView !== ViewState.AI_OPTIMIZER && (
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-sena-accent/5 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                )}
                
                <Cpu size={20} className={currentView === ViewState.AI_OPTIMIZER ? 'text-sena-accent' : 'text-purple-400 group-hover:text-purple-300'} />
                <span className="font-medium">AI Optimizer</span>
                <span className="absolute right-2 top-3 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sena-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-sena-accent"></span>
                </span>
            </button>
        </div>
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="font-bold text-xs text-white">CO</span>
            </div>
            <div className="flex-1 overflow-hidden">
                <p className="text-sm font-medium text-white truncate">Coordinador</p>
                <p className="text-xs text-slate-500 truncate">admin@sena.edu.co</p>
            </div>
            <LogOut size={16} className="text-slate-500 hover:text-white cursor-pointer"/>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;