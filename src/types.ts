export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  category: string;
  powerCV: number;
  transmission: 'Automatique' | 'Manuelle';
  pricePerDay: number;
  caution: number;
  minimumDuration: string;
  fuelType: string;
  image: string;
  features: string[];
  gallery: string[];
  reasonsToRent: string[];
  specs: {
    acceleration?: string; // e.g. "0-100: 7.2s"
    consumption?: string; // e.g. "5.8 L/100"
    seats: number;
    suitcases: number;
  };
}

export interface Condition {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to dynamic render lucide icons
}

export interface Advantage {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
  vehicle: string;
}
