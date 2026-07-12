import { BaseEntity } from './common';

export type AlertCategory = 'hoarding' | 'low_production' | 'storage_mismatch' | 'illegal_movement' | 'weather' | 'quality' | 'system';
export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type AlertStatus = 'new' | 'acknowledged' | 'investigating' | 'resolved' | 'dismissed';

export interface Alert extends BaseEntity {
  title: string;
  description: string;
  category: AlertCategory;
  severity: AlertSeverity;
  status: AlertStatus;
  
  // Location
  district?: string;
  tehsil?: string;
  unionCouncil?: string;
  
  // Related Entity
  relatedEntityType?: 'farmer' | 'land' | 'storage' | 'procurement' | 'crop';
  relatedEntityId?: string;
  relatedEntityName?: string;
  
  // Assignment
  assignedTo?: string;
  assignedToName?: string;
  
  // Resolution
  resolvedBy?: string;
  resolvedByName?: string;
  resolvedAt?: string;
  resolution?: string;
  
  // Timeline
  timeline: AlertTimelineEntry[];
}

export interface AlertTimelineEntry {
  id: string;
  action: string;
  description: string;
  performedBy: string;
  performedAt: string;
}

export interface AlertSummary {
  totalAlerts: number;
  criticalAlerts: number;
  highAlerts: number;
  newAlerts: number;
  resolvedAlerts: number;
  categoryWiseCount: Record<AlertCategory, number>;
}
