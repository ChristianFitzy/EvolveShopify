import { Vehicle, VehicleCompatibility, Fitment } from '@evolveshopify/shared';
import { compareVehicleStrings } from '@evolveshopify/shared';

export class FitmentMatcher {
  /**
   * Checks if a vehicle matches a specific compatibility entry
   */
  static matchesCompatibility(
    vehicle: Vehicle,
    compatibility: VehicleCompatibility
  ): boolean {
    // Check year range
    if (vehicle.year < compatibility.yearStart || vehicle.year > compatibility.yearEnd) {
      return false;
    }

    // Check make
    if (!compareVehicleStrings(vehicle.make, compatibility.make)) {
      return false;
    }

    // Check model
    if (!compareVehicleStrings(vehicle.model, compatibility.model)) {
      return false;
    }

    // Check submodel if specified
    if (compatibility.submodels && compatibility.submodels.length > 0 && vehicle.submodel) {
      const submodelMatch = compatibility.submodels.some(
        sm => compareVehicleStrings(sm, vehicle.submodel!)
      );
      if (!submodelMatch) {
        return false;
      }
    }

    // Check engine if specified
    if (compatibility.engines && compatibility.engines.length > 0 && vehicle.engine) {
      const engineMatch = compatibility.engines.some(
        eng => compareVehicleStrings(eng, vehicle.engine!)
      );
      if (!engineMatch) {
        return false;
      }
    }

    return true;
  }

  /**
   * Checks if a vehicle fits a product based on its fitment data
   */
  static doesVehicleFit(vehicle: Vehicle, fitment: Fitment): boolean {
    // Universal fit products fit all vehicles
    if (fitment.isUniversal) {
      return true;
    }

    // Check if vehicle matches any compatibility entry
    return fitment.vehicles.some(
      compat => this.matchesCompatibility(vehicle, compat)
    );
  }

  /**
   * Filters a list of products by vehicle compatibility
   */
  static filterProductsByVehicle(
    vehicle: Vehicle,
    fitments: Fitment[]
  ): string[] {
    return fitments
      .filter(fitment => this.doesVehicleFit(vehicle, fitment))
      .map(fitment => fitment.productId);
  }

  /**
   * Gets all vehicles that are compatible with a specific fitment
   */
  static getCompatibleVehicles(fitment: Fitment): Vehicle[] {
    const vehicles: Vehicle[] = [];

    for (const compat of fitment.vehicles) {
      for (let year = compat.yearStart; year <= compat.yearEnd; year++) {
        // If no specific submodels or engines, create base vehicle
        if (
          (!compat.submodels || compat.submodels.length === 0) &&
          (!compat.engines || compat.engines.length === 0)
        ) {
          vehicles.push({
            id: `${year}-${compat.make}-${compat.model}`,
            year,
            make: compat.make,
            model: compat.model
          });
        } else {
          // Generate combinations of submodels and engines
          const submodels = compat.submodels || [''];
          const engines = compat.engines || [''];

          for (const submodel of submodels) {
            for (const engine of engines) {
              vehicles.push({
                id: `${year}-${compat.make}-${compat.model}-${submodel}-${engine}`,
                year,
                make: compat.make,
                model: compat.model,
                submodel: submodel || undefined,
                engine: engine || undefined
              });
            }
          }
        }
      }
    }

    return vehicles;
  }
}
