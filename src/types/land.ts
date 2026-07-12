import { BaseEntity, EntityStatus } from './common';

export type LandType = 'irrigated' | 'rainfed' | 'barren' | 'orchard';
export type SoilType = 'clay' | 'sandy' | 'loamy' | 'silt' | 'mixed';
export type IrrigationSource = 'canal' | 'tubewell' | 'rain' | 'mixed' | 'none';

export interface Land extends BaseEntity {
  farmerId: string;
  farmerName: string;
  
  // Location
  district: string;
  tehsil: string;
  unionCouncil: string;
  village?: string;
  khasraNumber: string; // Land parcel number
  
  // Land Details
  area: number; // in acres
  landType: LandType;
  soilType: SoilType;
  irrigationSource: IrrigationSource;
  
  // Current Season
  currentCrop?: string;
  cropSeason?: 'rabi' | 'kharif';
  sowingDate?: string;
  expectedHarvestDate?: string;
  
  // Status
  status: EntityStatus;
  verified: boolean;
  
  // GIS Placeholder
  latitude?: number;
  longitude?: number;
  
  // History
  cropHistory: CropHistoryEntry[];
}

export interface CropHistoryEntry {
  id: string;
  season: 'rabi' | 'kharif';
  year: number;
  crop: string;
  area: number;
  expectedYield: number; // maunds per acre
  actualYield?: number;
  sowingDate: string;
  harvestDate?: string;
}

export interface LandSummary {
  totalLands: number;
  totalArea: number;
  irrigatedArea: number;
  rainfedArea: number;
  currentlyActive: number;
  districtWiseArea: Record<string, number>;
}
