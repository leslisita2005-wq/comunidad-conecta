
export type UserRole = 'resident' | 'administrator' | 'moderator';

export interface User {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  avatar?: string;
}

export type ReportCategory = 'water' | 'gas' | 'electricity' | 'garbage' | 'other';
export type ReportStatus = 'pending' | 'in-progress' | 'resolved' | 'closed';

export interface Report {
  id: string;
  residentName: string;
  phone: string;
  address: string;
  type: string; // The user-selected type
  description: string;
  category: ReportCategory; // AI categorized
  reasoning?: string; // AI reasoning
  status: ReportStatus;
  createdAt: string;
}
