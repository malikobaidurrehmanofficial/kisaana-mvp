import { BaseEntity } from './common';

export type UserRole = 'super_admin' | 'district_officer' | 'procurement_officer' | 'viewer';

export interface User extends BaseEntity {
  name: string;
  email: string;
  cnic: string;
  phone: string;
  role: UserRole;
  district?: string;
  avatar?: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark';
  language: 'en' | 'ur';
  notifications: boolean;
  emailNotifications: boolean;
  units: 'metric' | 'imperial';
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuditLog extends BaseEntity {
  userId: string;
  userName: string;
  action: string;
  module: string;
  details: string;
  ipAddress: string;
  timestamp: string;
}

export interface Permission {
  id: string;
  module: string;
  action: 'create' | 'read' | 'update' | 'delete';
  description: string;
}

export interface RoleDefinition {
  id: string;
  name: string;
  label: string;
  description: string;
  permissions: string[];
  isSystem: boolean;
}
