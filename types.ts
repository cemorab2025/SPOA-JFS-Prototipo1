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

export interface ScheduleBlock {
  id: string;
  day: 'Saturday' | 'Sunday';
  startTime: string;
  endTime: string;
  programId: string;
  programName: string;
  instructorId: string;
  instructorName: string;
  environmentId: string;
  environmentName: string;
  color: string;
}

export interface KPIData {
  conflicts: number;
  efficiency: number;
  assignedInstructors: number;
  totalInstructors: number;
}

export interface LogEntry {
  id: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: string;
}