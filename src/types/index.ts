export interface EnergyType {
  id: number;
  name: string;
  description: string;
  degradationTypes: DegradationType[];
  icon: string;
}

export interface DegradationProcess {
  id: DegradationType;
  name: string;
  description: string;
  mechanisms: string[];
  energyTypes: number[];
}

export interface CaseStudy {
  id: number;
  title: string;
  energyType: number;
  degradationType: DegradationType;
  location: {
    lat: number;
    lng: number;
  };
  country: string;
  year: number;
  description: string;
  impact: string;
  mitigation: string;
  image: string;
}

export type DegradationType = 'landslides' | 'soil-erosion' | 'desertification';

export interface Filters {
  energyType: string;
  degradationType: string;
  country: string;
}