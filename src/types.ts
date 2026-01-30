export interface TastingNotes {
  nose: string;
  palate: string;
  finish: string;
}

export interface Ratings {
  overall: number; // 1-5
  nose: number;
  palate: number;
  finish: number;
}

export interface WhiskyRecord {
  id: string;
  name: string;
  distillery: string;
  region: string;
  age?: string;
  abv?: string;
  type: string; // e.g., Single Malt, Blended, Bourbon, etc.
  notes: TastingNotes;
  ratings: Ratings;
  date: string;
  image?: string;
}
