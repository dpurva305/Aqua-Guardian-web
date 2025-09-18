
export enum Language {
  EN = 'en',
  HI = 'hi',
  PB = 'pb',
  BN = 'bn',
}

export enum AppScreen {
  DASHBOARD = 'dashboard',
  DATA_ENTRY = 'data_entry',
  SYMPTOM_CHECKER = 'symptom_checker',
  CONSULTATION = 'consultation',
}

export type TranslationSet = {
  // Header
  appTitle: string;
  dashboard: string;
  dataEntry: string;
  symptomChecker: string;
  consultDoctor: string;
  education: string;
  english: string;
  hindi: string;
  punjabi: string;
  bengali: string;
  
  // Dashboard
  welcome: string;
  dashboardOverview: string;
  filterByZone: string;
  allZones: string;
  activeAlerts: string;
  casesReported: string;
  highRiskZones: string;
  waterQualityStatus: string;
  safe: string;
  warning: string;
  danger: string;
  hotspotMap: string;
  caseTrends: string;
  waterQualityTrends: string;
  aiPrediction: string;
  noPrediction: string;
  loadingPrediction: string;
  predictionError: string;
  riskLevel: string;
  summary: string;
  recommendedActions: string;

  // Data Entry Form
  newDataReport: string;
  locationInfo: string;
  district: string;
  block: string;
  village: string;
  healthMetrics: string;
  diarrheaCases: string;
  choleraCases: string;
  typhoidCases: string;
  hepatitisCases: string;
  waterQuality: string;
  turbidity: string;
  phLevel: string;
  eColiCount: string;
  seasonalInfo: string;
  season: string;
  monsoon: string;
  winter: string;
  summer: string;
  submit: string;
  cancel: string;

  // Education Modal
  healthEducation: string;
  hygienePractices: string;
  practiceSafeHygiene: string;
  safeWater: string;
  drinkBoiledWater: string;
  foodSafety: string;
  eatCoveredFood: string;
  handwashing: string;
  washHands: string;
  close: string;

  // Symptom Checker
  symptomCheckerTitle: string;
  symptomCheckerDescription: string;
  selectSymptoms: string;
  fever: string;
  diarrhea: string;
  nauseaVomiting: string;
  dehydration: string;
  abdominalPain: string;
  headache: string;
  fatigue: string;
  jaundice: string;
  checkSymptoms: string;
  symptomAnalysis: string;
  potentialConditions: string;
  likelihood: string;
  disclaimer: string;
  disclaimerText: string;
  loadingSymptoms: string;

  // Consultation
  consultationTitle: string;
  consultationDescription: string;
  availableDoctors: string;
  consultNow: string;
  generalPhysician: string;
  pediatrician: string;
  gastroenterologist: string;
  consultationFee: string;
  availability: string;
};

export type Translations = {
  [key in Language]: TranslationSet;
};

export interface WaterQualityData {
  turbidity: number;
  ph: number;
  eColi: number;
}

export interface HealthReport {
  id: number;
  date: string;
  district: string;
  block: string;
  village: string;
  diarrhea: number;
  cholera: number;
  typhoid: number;
  hepatitis: number;
  waterQuality: WaterQualityData;
  season: 'Monsoon' | 'Winter' | 'Summer';
}

export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface ZoneRisk {
  zoneId: string;
  riskLevel: RiskLevel;
}

export interface PredictionResult {
  riskLevel: RiskLevel;
  predictionSummary: string;
  recommendedActions: string[];
  hotspotZones: ZoneRisk[];
}

export interface Zone {
  id: string;
  name: string;
  riskLevel: RiskLevel;
}

export interface PotentialDisease {
    diseaseName: string;
    likelihood: 'High' | 'Medium' | 'Low';
}

export interface SymptomPrediction {
    potentialDiseases: PotentialDisease[];
    recommendations: string[];
    disclaimer: string;
}

export interface Doctor {
    id: number;
    name: string;
    specialty: string;
    imageUrl: string;
    consultationFee: string;
    availability: string;
}