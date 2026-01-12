import { Vehicle } from '../types';

export function formatVehicle(vehicle: Vehicle): string {
  const parts = [
    vehicle.year,
    vehicle.make,
    vehicle.model,
    vehicle.submodel,
    vehicle.engine
  ].filter(Boolean);

  return parts.join(' ');
}

export function formatVehicleShort(vehicle: Vehicle): string {
  return `${vehicle.year} ${vehicle.make} ${vehicle.model}`;
}

export function parseVehicleString(vehicleStr: string): Partial<Vehicle> | null {
  const parts = vehicleStr.trim().split(/\s+/);

  if (parts.length < 3) {
    return null;
  }

  const year = parseInt(parts[0], 10);
  if (isNaN(year)) {
    return null;
  }

  return {
    year,
    make: parts[1],
    model: parts.slice(2).join(' ')
  };
}
