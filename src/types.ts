
export type Persona = 'BUDGET_EXPLORER' | 'MIDLIFE_COUPLE' | 'SENIOR_CITIZEN';

export interface TravelRecommendation {
  destination: string;
  duration: string;
  vibeCheck: string;
  whyItFits: string;
  itinerarySummary: string[];
}

export interface LeadData {
  name: string;
  email: string;
  phone: string;
  tripInterested: string;
  persona: string;
}
