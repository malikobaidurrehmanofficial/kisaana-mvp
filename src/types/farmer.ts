import { BaseEntity, EntityStatus } from './common';

export interface Farmer extends BaseEntity {
  // Personal Information
  name: string;
  fatherName: string;
  cnic: string;
  phone: string;
  email?: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  avatar?: string;
  
  // Address
  district: string;
  tehsil: string;
  unionCouncil: string;
  village?: string;
  address: string;
  
  // Farming Information
  totalLandArea: number; // in acres
  landOwnership: 'owner' | 'tenant' | 'both';
  farmingExperience: number; // in years
  primaryCrop: string;
  
  // Status
  status: EntityStatus;
  registrationDate: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  
  // Documents
  documents: FarmerDocument[];
  
  // Family
  familyMembers: FamilyMember[];
}

export interface FarmerDocument {
  id: string;
  type: 'cnic_front' | 'cnic_back' | 'land_deed' | 'bank_statement' | 'domicile' | 'other';
  name: string;
  url?: string;
  uploadedAt: string;
  verified: boolean;
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: 'spouse' | 'son' | 'daughter' | 'father' | 'mother' | 'brother' | 'sister' | 'other';
  age: number;
  cnic?: string;
  involvedInFarming: boolean;
}

export interface FarmerSummary {
  totalFarmers: number;
  activeFarmers: number;
  pendingVerification: number;
  totalLandRegistered: number;
  averageLandPerFarmer: number;
  districtWiseCount: Record<string, number>;
}
