// Common types used across the application

export type SortDirection = 'asc' | 'desc';

export interface PaginationState {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface SortState {
  column: string;
  direction: SortDirection;
}

export interface FilterState {
  search: string;
  [key: string]: string | string[] | boolean | number | undefined;
}

export interface TableState {
  pagination: PaginationState;
  sort: SortState;
  filters: FilterState;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface NavItem {
  title: string;
  href: string;
  icon?: string;
  badge?: string | number;
  children?: NavItem[];
  disabled?: boolean;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export interface StatsCardData {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease' | 'neutral';
  icon: string;
  description?: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  description: string;
  date: string;
  type: 'info' | 'success' | 'warning' | 'error';
  icon?: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

export type EntityStatus = 'active' | 'inactive' | 'pending' | 'suspended';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}
