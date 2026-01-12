import { Fitment, VehicleCompatibility } from '@evolveshopify/shared';

export interface ValidationError {
  field: string;
  message: string;
}

export class FitmentValidator {
  /**
   * Validates a compatibility entry
   */
  static validateCompatibility(
    compat: VehicleCompatibility
  ): ValidationError[] {
    const errors: ValidationError[] = [];

    // Validate year range
    if (compat.yearStart > compat.yearEnd) {
      errors.push({
        field: 'yearRange',
        message: 'Start year cannot be greater than end year'
      });
    }

    const currentYear = new Date().getFullYear();
    if (compat.yearStart < 1900 || compat.yearStart > currentYear + 2) {
      errors.push({
        field: 'yearStart',
        message: `Year must be between 1900 and ${currentYear + 2}`
      });
    }

    if (compat.yearEnd < 1900 || compat.yearEnd > currentYear + 2) {
      errors.push({
        field: 'yearEnd',
        message: `Year must be between 1900 and ${currentYear + 2}`
      });
    }

    // Validate make
    if (!compat.make || compat.make.trim().length === 0) {
      errors.push({
        field: 'make',
        message: 'Make is required'
      });
    }

    // Validate model
    if (!compat.model || compat.model.trim().length === 0) {
      errors.push({
        field: 'model',
        message: 'Model is required'
      });
    }

    return errors;
  }

  /**
   * Validates a complete fitment entry
   */
  static validateFitment(fitment: Fitment): ValidationError[] {
    const errors: ValidationError[] = [];

    // Validate product ID
    if (!fitment.productId || fitment.productId.trim().length === 0) {
      errors.push({
        field: 'productId',
        message: 'Product ID is required'
      });
    }

    // If not universal, must have at least one vehicle compatibility
    if (!fitment.isUniversal && (!fitment.vehicles || fitment.vehicles.length === 0)) {
      errors.push({
        field: 'vehicles',
        message: 'Non-universal fitments must have at least one vehicle compatibility'
      });
    }

    // Validate each compatibility entry
    if (fitment.vehicles) {
      fitment.vehicles.forEach((compat, index) => {
        const compatErrors = this.validateCompatibility(compat);
        compatErrors.forEach(error => {
          errors.push({
            field: `vehicles[${index}].${error.field}`,
            message: error.message
          });
        });
      });
    }

    return errors;
  }

  /**
   * Checks for overlapping compatibility entries
   */
  static findOverlaps(fitment: Fitment): string[] {
    const warnings: string[] = [];

    for (let i = 0; i < fitment.vehicles.length; i++) {
      for (let j = i + 1; j < fitment.vehicles.length; j++) {
        const compat1 = fitment.vehicles[i];
        const compat2 = fitment.vehicles[j];

        // Check if same make and model
        if (
          compat1.make.toLowerCase() === compat2.make.toLowerCase() &&
          compat1.model.toLowerCase() === compat2.model.toLowerCase()
        ) {
          // Check if year ranges overlap
          const yearsOverlap =
            compat1.yearStart <= compat2.yearEnd &&
            compat2.yearStart <= compat1.yearEnd;

          if (yearsOverlap) {
            warnings.push(
              `Overlapping entries found for ${compat1.make} ${compat1.model} ` +
              `between years ${Math.max(compat1.yearStart, compat2.yearStart)}-` +
              `${Math.min(compat1.yearEnd, compat2.yearEnd)}`
            );
          }
        }
      }
    }

    return warnings;
  }
}
