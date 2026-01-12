// Vehicle Types
export interface Vehicle {
  id: string;
  year: number;
  make: string;
  model: string;
  submodel?: string;
  engine?: string;
}

export interface VehicleFilter {
  years?: number[];
  makes?: string[];
  models?: string[];
  submodels?: string[];
}

// Fitment Types
export interface Fitment {
  id: string;
  productId: string;
  vehicles: VehicleCompatibility[];
  isUniversal: boolean;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface VehicleCompatibility {
  yearStart: number;
  yearEnd: number;
  make: string;
  model: string;
  submodels?: string[];
  engines?: string[];
  notes?: string;
}

// Product Types
export interface Product {
  id: string;
  shopifyProductId: string;
  title: string;
  sku: string;
  hasFitment: boolean;
  isUniversal: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// Garage Types
export interface Garage {
  id: string;
  customerId: string;
  vehicles: Vehicle[];
  createdAt: Date;
  updatedAt: Date;
}
