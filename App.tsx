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

  // Function called when AI finishes
  const handleOptimizationComplete = () => {
    setKpiData({
      conflicts: 0,
      efficiency: 98,
      assignedInstructors: 45, // All assigned
      totalInstructors: 45
    });
    
    // Add more mock items to schedule to simulate optimization result
    const newBlocks: ScheduleBlock[] = [
        {
            id: 'opt1', day: 'Saturday', startTime: '14:00', endTime: '18:00', 
            programId: 'ADSO-2', programName: 'ADSO - 25567', 
            instructorId: '5', instructorName: 'Luisa Henao', 
            environmentId: 'e5', environmentName: 'Sala Bilingüismo', color: 'bg-pink-600'
        },
         {
            id: 'opt2', day: 'Sunday', startTime: '07:00', endTime: '12:00', 
            programId: 'RH-2', programName: 'Gestión RH', 
            instructorId: '4', instructorName: 'Jorge Tadeo', 
            environmentId: 'e6', environmentName: 'Sala Cómputo 2', color: 'bg-orange-600'
        }
    ];
    setSchedule([...MOCK_SCHEDULE, ...newBlocks]);
  };

  const renderView = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return <Dashboard kpiData={kpiData} />;
      case ViewState.INSTRUCTORS:
        return <InstructorList instructors={MOCK_INSTRUCTORS} />;
      case ViewState.AI_OPTIMIZER:
        return <AIOptimizer onOptimizationComplete={handleOptimizationComplete} />;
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