
import { User, Report, UserRole } from './types';

// Pre-loaded user 'Yulio'
const USERS: User[] = [
  { id: '1', name: 'Yulio', username: 'yulio', role: 'administrator', avatar: 'https://picsum.photos/seed/yulio/150/150' },
  { id: '2', name: 'Moderador Juan', username: 'juan_mod', role: 'moderator' },
  { id: '3', name: 'Vecino Maria', username: 'maria', role: 'resident' },
];

let REPORTS: Report[] = [
  {
    id: 'R-001',
    residentName: 'Ana García',
    phone: '555-1234',
    address: 'Calle Falsa 123',
    type: 'Agua',
    description: 'Fuga masiva en la calle principal',
    category: 'water',
    reasoning: 'Menciona una fuga de agua.',
    status: 'pending',
    createdAt: new Date().toISOString()
  }
];

export const getReports = () => [...REPORTS];

export const addReport = (report: Omit<Report, 'id' | 'createdAt'>) => {
  const newReport: Report = {
    ...report,
    id: `R-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`,
    createdAt: new Date().toISOString()
  };
  REPORTS = [newReport, ...REPORTS];
  return newReport;
};

export const updateReportStatus = (id: string, status: Report['status']) => {
  REPORTS = REPORTS.map(r => r.id === id ? { ...r, status } : r);
};

export const getUser = (username: string) => USERS.find(u => u.username === username);

export const validateLogin = (username: string, pass: string) => {
  if (username === 'yulio' && pass === '123456') return USERS[0];
  if (username === 'juan_mod' && pass === 'mod123') return USERS[1];
  if (username === 'maria' && pass === 'vecina123') return USERS[2];
  return null;
};
