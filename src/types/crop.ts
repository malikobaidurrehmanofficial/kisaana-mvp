import { BaseEntity } from './common';

export type CropSeason = 'rabi' | 'kharif';
export type CropType = 'wheat' | 'rice' | 'cotton' | 'sugarcane' | 'maize' | 'other';

export interface HarvestRecord extends BaseEntity {
  farmerId: string;
  farmerName: string;
  landId: string;
  
  // Crop Details
  cropType: CropType;
  season: CropSeason;
  year: number;
  
  // Area
  cultivatedArea: number; // acres
  
  // Production
  expectedYield: number; // maunds per acre
  expectedProduction: number; // total maunds
  actualYield?: number; // maunds per acre
  actualProduction?: number; // total maunds
  
  // Dates
  sowingDate: string;
  expectedHarvestDate: string;
  actualHarvestDate?: string;
  
  // Quality
  qualityGrade?: 'A' | 'B' | 'C' | 'D';
  moistureContent?: number; // percentage
  
  // Location
  district: string;
  tehsil: string;
  unionCouncil: string;
  
  // Status
  status: 'sowing' | 'growing' | 'harvesting' | 'harvested' | 'sold';
}

export interface CropSummary {
  totalExpectedProduction: number;
  totalActualProduction: number;
  yieldGap: number;
  averageYield: number;
  totalCultivatedArea: number;
  seasonWiseProduction: Record<string, number>;
  districtWiseProduction: Record<string, number>;
}

export interface YieldComparison {
  district: string;
  expected: number;
  actual: number;
  difference: number;
  percentageAchieved: number;
}
