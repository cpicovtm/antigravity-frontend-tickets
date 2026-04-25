export type ApiEnvelope<T> = {
  status: 'success' | 'error';
  data: T;
};

export type UserProfile = 'ADMIN' | 'SOPORTE' | 'CLIENTE';
export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  profileId: string;
}

export interface LoginResponse {
  user: AuthUser;
  token: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  userId: string;
  assignedTo: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Profile {
  id: string;
  name: string;
  description?: string;
}

export interface ModuleItem {
  id: string;
  name: string;
  description?: string;
  active?: boolean;
}

export interface OptionItem {
  id: string;
  moduleId: string;
  name: string;
  path?: string;
  icon?: string;
}
