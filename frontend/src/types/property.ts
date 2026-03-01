// Property types for the real estate platform

export type PropertyType = 'flat' | 'house' | 'villa' | 'farmhouse' | 'land';
export type ListingType = 'buy' | 'rent';
export type RequestType = 'buy' | 'sell' | 'rent' | 'collaborate';

export interface FlatDetails {
  bhkType: '1rk' | '1bhk' | '2bhk' | '3bhk' | '4bhk';
  floor: number;
  totalFloors: number;
  furnishing: 'unfurnished' | 'semi-furnished' | 'fully-furnished';
}

export interface HouseDetails {
  storeys: number;
  bedrooms: number;
  bathrooms: number;
  parking: number;
}

export interface VillaDetails {
  bedrooms: number;
  bathrooms: number;
  gardenArea: number;
  swimmingPool: boolean;
  parking: number;
}

export interface FarmhouseDetails {
  bedrooms: number;
  farmArea: number;
  hasOrchard: boolean;
  hasPond: boolean;
  hasStables: boolean;
}

export interface LandDetails {
  plotSize: number;
  plotUnit: 'sqft' | 'sqm' | 'acre' | 'hectare';
  landType: 'residential' | 'commercial' | 'agricultural' | 'industrial';
  isFenced: boolean;
}

export type PropertyDetails = FlatDetails | HouseDetails | VillaDetails | FarmhouseDetails | LandDetails;

export interface Property {
  id: string;
  title: string;
  description: string;
  propertyType: PropertyType;
  listingType: ListingType;
  price: number;
  priceUnit: 'total' | 'per-month' | 'per-sqft';
  area: number;
  areaUnit: 'sqft' | 'sqm';
  location: string;
  city: string;
  state: string;
  pincode: string;
  readyToMove: boolean;
  possessionDate?: string;
  amenities: string[];
  images: string[];
  details: PropertyDetails;
  createdAt: string;
  updatedAt: string;
  featured: boolean;
}

export interface UpcomingProject {
  id: string;
  title: string;
  description: string;
  projectType: 'apartment-complex' | 'duplex-society' | 'township' | 'commercial-complex' | 'villa-community';
  developer: string;
  location: string;
  city: string;
  expectedCompletion: string;
  priceRange: {
    min: number;
    max: number;
  };
  totalUnits: number;
  amenities: string[];
  images: string[];
  highlights: string[];
  createdAt: string;
}

export interface UserRequest {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferredLocation: string;
  preferredPropertyType: PropertyType;
  requestType: RequestType;
  budget?: {
    min: number;
    max: number;
  };
  message?: string;
  createdAt: string;
}

export interface PropertyFilters {
  area?: {
    min: number;
    max: number;
  };
  budget?: {
    min: number;
    max: number;
  };
  readyToMove?: boolean;
  propertyType?: PropertyType[];
  listingType?: ListingType;
  location?: string;
  // Category filter (Residential / Commercial / Industrial)
  category?: string;
  // Flat specific
  bhkType?: string[];
  // House specific
  storeys?: number;
  // Villa specific
  hasSwimmingPool?: boolean;
  // Farmhouse specific
  hasOrchard?: boolean;
  hasPond?: boolean;
  // Land specific
  landType?: string;
  plotSize?: {
    min: number;
    max: number;
  };
}
