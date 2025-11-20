export enum ViewState {
  DASHBOARD = 'dashboard',
  INSTRUCTORS = 'instructors',
  ENVIRONMENTS = 'environments',
  AI_OPTIMIZER = 'ai_optimizer',
  SCHEDULE = 'schedule'
}

export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  skills: string[];
  availability: 'Available' | 'Unavailable' | 'Partial';
  email: string;
  hoursAssigned: number;
}

export interface Environment {
  id: string;
  name: string;
  type: 'Computo' | 'Aula' | 'Auditorio';
  capacity: number;
  status: 'Available' | 'Maintenance';
}

export interface ProgramRequest {
  id: string;
  programName: string; // Ficha
  requiredSpecialty: string; // Must match Instructor.specialty
  durationHours: number;
  priority: number; // 1 = High, 3 = Low
}

export interface ScheduleBlock {
  id: string;
  day: 'Saturday' | 'Sunday';
  startTime: string; // Format "HH:MM"
  endTime: string;
  programId: string;
  programName: string;
  instructorId: string;
  instructorName: string;
  environmentId: string;
  environmentName: string;
  color: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: 'high' | 'medium' | 'low';
}

export interface ChartDataPoint {
  name: string;
  value: number;
}

export interface KPIData {
  conflicts: number;
  efficiency: number;
  assignedInstructors: number;
  totalInstructors: number;
  alerts: Alert[];
  occupancyData: ChartDataPoint[];
}

export interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}

export type OnOptimizationComplete = (newSchedule: ScheduleBlock[], newKpi: KPIData) => void;