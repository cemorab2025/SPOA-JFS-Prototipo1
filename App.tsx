import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InstructorList from './components/InstructorList';
import EnvironmentList from './components/EnvironmentList';
import AIOptimizer from './components/AIOptimizer';
import ScheduleView from './components/ScheduleView';
import { ViewState, KPIData, ScheduleBlock, Instructor, Environment, ProgramRequest, Alert, ChartDataPoint } from './types';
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

  // --- REAL-TIME METRICS CALCULATION ---
  useEffect(() => {
    calculateDashboardMetrics();
  }, [schedule, environments, instructors]);

  const calculateDashboardMetrics = () => {
    const alerts: Alert[] = [];
    let conflictCount = 0;

    // 1. Conflict Detection (Overlap Logic)
    const parseTime = (t: string) => {
        const [h, m] = t.split(':').map(Number);
        return h + m / 60;
    };

    // Simple O(N^2) collision check
    for (let i = 0; i < schedule.length; i++) {
        for (let j = i + 1; j < schedule.length; j++) {
            const b1 = schedule[i];
            const b2 = schedule[j];

            if (b1.day === b2.day) {
                const start1 = parseTime(b1.startTime);
                const end1 = parseTime(b1.endTime);
                const start2 = parseTime(b2.startTime);
                const end2 = parseTime(b2.endTime);

                // Check overlap
                if (Math.max(start1, start2) < Math.min(end1, end2)) {
                    // Check Type of Conflict
                    if (b1.environmentId === b2.environmentId) {
                        conflictCount++;
                        alerts.push({
                            id: `c-${Date.now()}-${i}-${j}`,
                            title: 'Cruce de Ambiente',
                            message: `${b1.environmentName} asignado doblemente el ${b1.day} a las ${b1.startTime}.`,
                            severity: 'high'
                        });
                    } else if (b1.instructorId === b2.instructorId) {
                        conflictCount++;
                         alerts.push({
                            id: `c-inst-${Date.now()}-${i}-${j}`,
                            title: 'Cruce de Instructor',
                            message: `${b1.instructorName} tiene dos clases simultáneas el ${b1.day} a las ${b1.startTime}.`,
                            severity: 'medium'
                        });
                    }
                }
            }
        }
    }

    // 2. Efficiency Calculation
    // Assumption: 4 blocks available per weekend (Sat AM, Sat PM, Sun AM, Sun PM) per active environment
    const activeEnvironments = environments.filter(e => e.status === 'Available');
    const totalCapacityBlocks = activeEnvironments.length * 4; 
    const usedBlocks = schedule.length;
    
    // Prevent division by zero
    const efficiency = totalCapacityBlocks > 0 
        ? Math.round((usedBlocks / totalCapacityBlocks) * 100) 
        : 0;

    // 3. Unique Instructors
    const uniqueInstructors = new Set(schedule.map(s => s.instructorId)).size;

    // 4. Chart Data: Occupancy by Room Type
    const occupancyMap: Record<string, number> = {
        'Computo': 0,
        'Aula': 0,
        'Auditorio': 0
    };

    schedule.forEach(block => {
        const env = environments.find(e => e.id === block.environmentId);
        if (env && env.type) {
            occupancyMap[env.type] = (occupancyMap[env.type] || 0) + 1;
        }
    });

    const occupancyData: ChartDataPoint[] = [
        { name: 'Salas Cómputo', value: occupancyMap['Computo'] },
        { name: 'Aulas', value: occupancyMap['Aula'] },
        { name: 'Auditorios', value: occupancyMap['Auditorio'] },
    ];

    setKpiData({
        conflicts: conflictCount,
        efficiency: Math.min(efficiency, 100), // Cap at 100%
        assignedInstructors: uniqueInstructors,
        totalInstructors: instructors.length,
        alerts: alerts.slice(0, 5), // Keep top 5 recent alerts
        occupancyData
    });
  };

  // --- HANDLERS ---

  const handleOptimizationComplete = (newSchedule: ScheduleBlock[], newKpi: KPIData) => {
    setSchedule(newSchedule);
    // KPI update is handled by useEffect now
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