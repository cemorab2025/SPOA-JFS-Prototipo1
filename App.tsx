import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InstructorList from './components/InstructorList';
import EnvironmentList from './components/EnvironmentList';
import AIOptimizer from './components/AIOptimizer';
import ScheduleView from './components/ScheduleView';
import { ViewState, KPIData, ScheduleBlock, Instructor, Environment, ProgramRequest } from './types';
import { INITIAL_KPI, MOCK_INSTRUCTORS, MOCK_SCHEDULE, MOCK_ENVIRONMENTS, UNASSIGNED_PROGRAMS } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // --- STATE MANAGEMENT WITH LOCAL STORAGE ---

  const [instructors, setInstructors] = useState<Instructor[]>(() => {
    const saved = localStorage.getItem('instructors');
    return saved ? JSON.parse(saved) : MOCK_INSTRUCTORS;
  });

  const [environments, setEnvironments] = useState<Environment[]>(() => {
    const saved = localStorage.getItem('environments');
    return saved ? JSON.parse(saved) : MOCK_ENVIRONMENTS;
  });

  const [programs, setPrograms] = useState<ProgramRequest[]>(() => {
      // In a real app, we would likely persist this too, or fetch from API
      // For this prototype, we reset to default logic on refresh to make testing easier
      // unless we explicitly want to persist. Let's persist for consistency.
      const saved = localStorage.getItem('programs');
      return saved ? JSON.parse(saved) : UNASSIGNED_PROGRAMS;
  });

  const [schedule, setSchedule] = useState<ScheduleBlock[]>(() => {
    const saved = localStorage.getItem('schedule');
    return saved ? JSON.parse(saved) : MOCK_SCHEDULE;
  });

  const [kpiData, setKpiData] = useState<KPIData>(() => {
     const saved = localStorage.getItem('kpiData');
     return saved ? JSON.parse(saved) : INITIAL_KPI;
  });

  // --- PERSISTENCE EFFECTS ---
  useEffect(() => localStorage.setItem('instructors', JSON.stringify(instructors)), [instructors]);
  useEffect(() => localStorage.setItem('environments', JSON.stringify(environments)), [environments]);
  useEffect(() => localStorage.setItem('programs', JSON.stringify(programs)), [programs]);
  useEffect(() => localStorage.setItem('schedule', JSON.stringify(schedule)), [schedule]);
  useEffect(() => localStorage.setItem('kpiData', JSON.stringify(kpiData)), [kpiData]);

  // --- HANDLERS ---

  const handleOptimizationComplete = (newSchedule: ScheduleBlock[], newKpi: KPIData) => {
    setSchedule(newSchedule);
    setKpiData(newKpi);
  };

  const handleAddInstructor = (newInstructor: Instructor) => {
    setInstructors(prev => [...prev, newInstructor]);
  };

  const handleUpdateEnvironment = (updatedEnv: Environment) => {
      setEnvironments(prev => prev.map(env => env.id === updatedEnv.id ? updatedEnv : env));
  };

  // --- RENDER LOGIC ---

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard kpiData={kpiData} />;
      case ViewState.INSTRUCTORS:
        return <InstructorList instructors={instructors} onAddInstructor={handleAddInstructor} />;
      case ViewState.ENVIRONMENTS:
        return <EnvironmentList environments={environments} onUpdateEnvironment={handleUpdateEnvironment} />;
      case ViewState.AI_OPTIMIZER:
        return <AIOptimizer 
          currentSchedule={schedule} 
          onOptimizationComplete={handleOptimizationComplete}
          instructors={instructors}
          environments={environments}
          programs={programs}
        />;
      case ViewState.SCHEDULE:
        return <ScheduleView schedule={schedule} instructors={instructors} />;
      default:
        return (
            <div className="flex items-center justify-center h-full text-slate-500">
                <p>Módulo en desarrollo: {currentView}</p>
            </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-sena-bg text-sena-text font-sans selection:bg-sena-accent selection:text-black">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8 transition-all duration-300 relative">
        {/* Background Ambient Effects */}
        <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-[-10%] left-[20%] w-[400px] h-[400px] bg-sena-accent/5 rounded-full blur-[120px]"></div>
        </div>

        {renderView()}
      </main>
    </div>
  );
};

export default App;