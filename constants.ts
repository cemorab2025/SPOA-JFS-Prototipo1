import { Instructor, ScheduleBlock, KPIData, Environment, ProgramRequest } from './types';

export const INITIAL_KPI: KPIData = {
  conflicts: 3, // Initial state with some conflicts
  efficiency: 45,
  assignedInstructors: 3,
  totalInstructors: 5,
  alerts: [],
  occupancyData: []
};

export const MOCK_INSTRUCTORS: Instructor[] = [
  {
    id: '1',
    name: 'Carlos Mora',
    specialty: 'Inteligencia Artificial',
    skills: ['Python', 'Machine Learning', 'Cloud Computing'],
    availability: 'Available',
    email: 'cmora@sena.edu.co',
    hoursAssigned: 0 // Will be calculated dynamically
  },
  {
    id: '2',
    name: 'Fabio Romero',
    specialty: 'Gestión Administrativa',
    skills: ['BPMN', 'Liderazgo', 'Scrum'],
    availability: 'Partial',
    email: 'fromero@sena.edu.co',
    hoursAssigned: 0
  },
  {
    id: '3',
    name: 'Ana María Velasco',
    specialty: 'Desarrollo Web',
    skills: ['React', 'Node.js', 'UI/UX'],
    availability: 'Available',
    email: 'avelasco@sena.edu.co',
    hoursAssigned: 0
  },
  {
    id: '4',
    name: 'Jorge Tadeo',
    specialty: 'Base de Datos',
    skills: ['SQL', 'Mongo', 'ETL'],
    availability: 'Unavailable',
    email: 'jtadeo@sena.edu.co',
    hoursAssigned: 0
  },
  {
    id: '5',
    name: 'Luisa Fernanda Henao',
    specialty: 'Inglés Técnico',
    skills: ['Bilingüismo', 'Redacción', 'Oralidad'],
    availability: 'Available',
    email: 'lhenao@sena.edu.co',
    hoursAssigned: 0
  }
];

export const MOCK_ENVIRONMENTS: Environment[] = [
  { id: 'env1', name: 'Torre Occidental - 401', type: 'Computo', capacity: 30, status: 'Available' },
  { id: 'env2', name: 'Sala Gerencia 2', type: 'Aula', capacity: 25, status: 'Available' },
  { id: 'env3', name: 'Lab Mac 1', type: 'Computo', capacity: 20, status: 'Available' },
  { id: 'env4', name: 'Auditorio Principal', type: 'Auditorio', capacity: 100, status: 'Available' },
  { id: 'env5', name: 'Sala Bilingüismo', type: 'Aula', capacity: 25, status: 'Available' },
  { id: 'env6', name: 'Sala Cómputo 2', type: 'Computo', capacity: 30, status: 'Available' }
];

// Initial "Hardcoded" schedule to represent pre-existing bookings
export const MOCK_SCHEDULE: ScheduleBlock[] = [
  {
    id: 's1',
    day: 'Saturday',
    startTime: '07:00',
    endTime: '12:00',
    programId: 'PRE-EXISTING',
    programName: 'Mantenimiento Sala',
    instructorId: '999',
    instructorName: 'Mantenimiento',
    environmentId: 'env3',
    environmentName: 'Lab Mac 1',
    color: 'bg-slate-600'
  }
];

// Programs that need to be assigned by the AI
export const UNASSIGNED_PROGRAMS: ProgramRequest[] = [
  { id: 'req1', programName: 'ADSO - 25567 (Python)', requiredSpecialty: 'Inteligencia Artificial', durationHours: 5, priority: 1 },
  { id: 'req2', programName: 'RH - 102 (Liderazgo)', requiredSpecialty: 'Gestión Administrativa', durationHours: 4, priority: 1 },
  { id: 'req3', programName: 'ADSO - 26611 (Frontend)', requiredSpecialty: 'Desarrollo Web', durationHours: 5, priority: 2 },
  { id: 'req4', programName: 'Bilingüismo - Ficha 99', requiredSpecialty: 'Inglés Técnico', durationHours: 4, priority: 1 },
  { id: 'req5', programName: 'ADSO - 25567 (SQL)', requiredSpecialty: 'Base de Datos', durationHours: 5, priority: 1 }, // This should fail (Instructor Unavailable)
  { id: 'req6', programName: 'ADSO - 25567 (Refuerzo)', requiredSpecialty: 'Inteligencia Artificial', durationHours: 4, priority: 3 }
];