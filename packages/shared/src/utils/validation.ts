import { Vehicle } from '../types';

export function isValidYear(year: number): boolean {
  const currentYear = new Date().getFullYear();
  return year >= 1900 && year <= currentYear + 2;
}

export function isValidVehicle(vehicle: Partial<Vehicle>): boolean {
  if (!vehicle.year || !vehicle.make || !vehicle.model) {
    return false;
  }

  return isValidYear(vehicle.year);
}

export function normalizeString(str: string): string {
  return str.trim().toLowerCase();
}

export function compareVehicleStrings(a: string, b: string): boolean {
  return normalizeString(a) === normalizeString(b);
}
