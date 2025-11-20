import { Instructor, ScheduleBlock, KPIData } from './types';

export const INITIAL_KPI: KPIData = {
  conflicts: 12, // Starts high to show need for AI
  efficiency: 65,
  assignedInstructors: 14,
  totalInstructors: 45
};

export const MOCK_INSTRUCTORS: Instructor[] = [
  {
    id: '1',
    name: 'Carlos Mora',
    specialty: 'Inteligencia Artificial',
    skills: ['Python', 'Machine Learning', 'Cloud Computing'],
    availability: 'Available',
    email: 'cmora@sena.edu.co',
    hoursAssigned: 12
  },
  {
    id: '2',
    name: 'Fabio Romero',
    specialty: 'Gestión Administrativa',
    skills: ['BPMN', 'Liderazgo', 'Scrum'],
    availability: 'Partial',
    email: 'fromero@sena.edu.co',
    hoursAssigned: 8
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
    hoursAssigned: 16
  }
];

export const MOCK_SCHEDULE: ScheduleBlock[] = [
  {
    id: 's1',
    day: 'Saturday',
    startTime: '07:00',
    endTime: '10:00',
    programId: 'ADSO-255',
    programName: 'ADSO - Ficha 25567',
    instructorId: '1',
    instructorName: 'Carlos Mora',
    environmentId: 'env1',
    environmentName: 'Torre Occidental - 401',
    color: 'bg-blue-600'
  },
  {
    id: 's2',
    day: 'Saturday',
    startTime: '10:00',
    endTime: '13:00',
    programId: 'RH-102',
    programName: 'Gestión RH - Ficha 102',
    instructorId: '2',
    instructorName: 'Fabio Romero',
    environmentId: 'env2',
    environmentName: 'Sala Gerencia 2',
    color: 'bg-purple-600'
  },
  {
    id: 's3',
    day: 'Sunday',
    startTime: '08:00',
    endTime: '12:00',
    programId: 'ADSO-255',
    programName: 'ADSO - Ficha 25567',
    instructorId: '3',
    instructorName: 'Ana María Velasco',
    environmentId: 'env3',
    environmentName: 'Lab Mac 1',
    color: 'bg-blue-600'
  }
];
