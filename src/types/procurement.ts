import { BaseEntity, EntityStatus } from './common';

export interface ProcurementCenter extends BaseEntity {
  name: string;
  code: string;
  
  // Location
  district: string;
  tehsil: string;
  unionCouncil: string;
  address: string;
  
  // Capacity
  totalCapacity: number; // in maunds
  currentStock: number; // in maunds
  availableCapacity: number; // in maunds
  
  // Contact
  inchargeName: string;
  inchargePhone: string;
  inchargeEmail?: string;
  
  // Status
  status: EntityStatus;
  operationalStatus: 'open' | 'closed' | 'maintenance';
  
  // Season
  season: string;
  year: number;
  openingDate: string;
  closingDate?: string;
  
  // Statistics
  totalFarmersServed: number;
  totalWheatProcured: number;
  
  // Collections
  collections: ProcurementCollection[];
}

export interface ProcurementCollection extends BaseEntity {
  centerId: string;
  centerName: string;
  farmerId: string;
  farmerName: string;
  farmerCnic: string;
  
  // Wheat Details
  quantity: number; // in maunds
  qualityGrade: 'A' | 'B' | 'C' | 'D';
  moistureContent: number; // percentage
  pricePerMaund: number;
  totalAmount: number;
  
  // Receipt
  receiptNumber: string;
  receiptDate: string;
  
  // Payment
  paymentStatus: 'pending' | 'processing' | 'completed' | 'failed';
  paymentMethod?: 'bank_transfer' | 'cheque' | 'cash';
  paymentDate?: string;
  
  // Status
  status: 'received' | 'weighed' | 'graded' | 'paid' | 'rejected';
}

export interface ProcurementSummary {
  totalCenters: number;
  activeCenters: number;
  totalProcured: number;
  totalFarmersServed: number;
  averagePricePerMaund: number;
  totalPaymentDisbursed: number;
  districtWiseProcurement: Record<string, number>;
}
