export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

export enum BandFeature {
  ESIM = 'Embedded eSIM (LTE)',
  BATTERY = 'Long-lasting Curved Battery',
  TRIMIC = 'Tri-Microphone Array',
  MCU = 'Micro Controller Unit',
  SHAKTICODE = 'SHAKTI-Code (SOS)',
}

export interface SimulationResult {
  action: 'SOS' | 'MESSAGE' | 'ALARM' | 'IGNORE';
  details: string;
  recipient?: string;
  location?: boolean;
}
