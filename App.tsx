import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InstructorList from './components/InstructorList';
import AIOptimizer from './components/AIOptimizer';
import ScheduleView from './components/ScheduleView';
import { ViewState, KPIData, ScheduleBlock } from './types';
import { INITIAL_KPI, MOCK_INSTRUCTORS, MOCK_SCHEDULE } from './constants';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  const [kpiData, setKpiData] = useState<KPIData>(INITIAL_KPI);
  const [schedule, setSchedule] = useState<ScheduleBlock[]>(MOCK_SCHEDULE);

  // Function called when AI finishes with REAL calculated data
  const handleOptimizationComplete = (newSchedule: ScheduleBlock[], newKpi: KPIData) => {
    setSchedule(newSchedule);
    setKpiData(newKpi);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard kpiData={kpiData} />;
      case ViewState.INSTRUCTORS:
        return <InstructorList instructors={MOCK_INSTRUCTORS} />;
      case ViewState.AI_OPTIMIZER:
        return <AIOptimizer 
          currentSchedule={schedule} 
          onOptimizationComplete={handleOptimizationComplete} 
        />;
      case ViewState.SCHEDULE:
        return <ScheduleView schedule={schedule} />;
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