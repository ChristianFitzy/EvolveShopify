import { Fitment, VehicleFilter } from '@evolveshopify/shared';

export class FitmentQuery {
  /**
   * Extracts unique years from fitment data
   */
  static getYears(fitments: Fitment[]): number[] {
    const years = new Set<number>();

    fitments.forEach(fitment => {
      fitment.vehicles.forEach(compat => {
        for (let year = compat.yearStart; year <= compat.yearEnd; year++) {
          years.add(year);
        }
      });
    });

    return Array.from(years).sort((a, b) => b - a);
  }

  /**
   * Extracts unique makes from fitment data
   */
  static getMakes(fitments: Fitment[], year?: number): string[] {
    const makes = new Set<string>();

    fitments.forEach(fitment => {
      fitment.vehicles.forEach(compat => {
        if (!year || (year >= compat.yearStart && year <= compat.yearEnd)) {
          makes.add(compat.make);
        }
      });
    });

    return Array.from(makes).sort();
  }

  /**
   * Extracts unique models from fitment data
   */
  static getModels(fitments: Fitment[], year?: number, make?: string): string[] {
    const models = new Set<string>();

    fitments.forEach(fitment => {
      fitment.vehicles.forEach(compat => {
        const yearMatch = !year || (year >= compat.yearStart && year <= compat.yearEnd);
        const makeMatch = !make || compat.make.toLowerCase() === make.toLowerCase();

        if (yearMatch && makeMatch) {
          models.add(compat.model);
        }
      });
    });

    return Array.from(models).sort();
  }

  /**
   * Extracts unique submodels from fitment data
   */
  static getSubmodels(
    fitments: Fitment[],
    year?: number,
    make?: string,
    model?: string
  ): string[] {
    const submodels = new Set<string>();

    fitments.forEach(fitment => {
      fitment.vehicles.forEach(compat => {
        const yearMatch = !year || (year >= compat.yearStart && year <= compat.yearEnd);
        const makeMatch = !make || compat.make.toLowerCase() === make.toLowerCase();
        const modelMatch = !model || compat.model.toLowerCase() === model.toLowerCase();

        if (yearMatch && makeMatch && modelMatch && compat.submodels) {
          compat.submodels.forEach(sm => submodels.add(sm));
        }
      });
    });

    return Array.from(submodels).sort();
  }

  /**
   * Filters fitments based on vehicle criteria
   */
  static filter(fitments: Fitment[], filter: VehicleFilter): Fitment[] {
    return fitments.filter(fitment => {
      if (fitment.isUniversal) {
        return true;
      }

      return fitment.vehicles.some(compat => {
        // Check years
        if (filter.years && filter.years.length > 0) {
          const yearMatch = filter.years.some(
            year => year >= compat.yearStart && year <= compat.yearEnd
          );
          if (!yearMatch) return false;
        }

        // Check makes
        if (filter.makes && filter.makes.length > 0) {
          const makeMatch = filter.makes.some(
            make => make.toLowerCase() === compat.make.toLowerCase()
          );
          if (!makeMatch) return false;
        }

        // Check models
        if (filter.models && filter.models.length > 0) {
          const modelMatch = filter.models.some(
            model => model.toLowerCase() === compat.model.toLowerCase()
          );
          if (!modelMatch) return false;
        }

        // Check submodels
        if (filter.submodels && filter.submodels.length > 0 && compat.submodels) {
          const submodelMatch = filter.submodels.some(
            submodel => compat.submodels?.some(
              sm => sm.toLowerCase() === submodel.toLowerCase()
            )
          );
          if (!submodelMatch) return false;
        }

        return true;
      });
    });
  }
}
