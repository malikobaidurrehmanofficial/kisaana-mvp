import { BaseEntity, EntityStatus } from './common';

export type StorageType = 'government' | 'private';
export type StorageFacilityType = 'godown' | 'silo' | 'warehouse' | 'cold_storage';

export interface StorageFacility extends BaseEntity {
  name: string;
  code: string;
  type: StorageType;
  facilityType: StorageFacilityType;
  
  // Location
  district: string;
  tehsil: string;
  unionCouncil: string;
  address: string;
  
  // Capacity
  totalCapacity: number; // in maunds
  currentStock: number; // in maunds
  availableCapacity: number;
  utilizationPercentage: number;
  
  // Contact
  managerName: string;
  managerPhone: string;
  managerEmail?: string;
  
  // Condition
  condition: 'excellent' | 'good' | 'fair' | 'poor' | 'critical';
  lastInspectionDate?: string;
  nextInspectionDate?: string;
  
  // Status
  status: EntityStatus;
  
  // Stock Movements
  movements: StockMovement[];
}

export interface StockMovement extends BaseEntity {
  facilityId: string;
  facilityName: string;
  
  type: 'inward' | 'outward' | 'transfer';
  quantity: number; // in maunds
  
  // Source/Destination
  sourceType?: 'procurement_center' | 'storage_facility' | 'external';
  sourceId?: string;
  sourceName?: string;
  destinationType?: 'storage_facility' | 'distribution' | 'external';
  destinationId?: string;
  destinationName?: string;
  
  // Details
  vehicleNumber?: string;
  driverName?: string;
  gatePassNumber: string;
  
  // Dates
  movementDate: string;
  
  // Status
  status: 'pending' | 'in_transit' | 'completed' | 'cancelled';
  
  // Verification
  verifiedBy?: string;
  verifiedAt?: string;
}

export interface StorageSummary {
  totalGovernmentFacilities: number;
  totalPrivateFacilities: number;
  totalGovernmentCapacity: number;
  totalPrivateCapacity: number;
  totalGovernmentStock: number;
  totalPrivateStock: number;
  overallUtilization: number;
  districtWiseStorage: Record<string, { capacity: number; stock: number }>;
}
