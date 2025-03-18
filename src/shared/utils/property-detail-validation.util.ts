import { BadRequestException } from '@nestjs/common';
import { PropertyUse } from '@prisma/client';

interface PropertyDetailUpdateInput {
  residentialDetails?: any;
}

interface DetailValidationError {
  key: keyof PropertyDetailUpdateInput;
  requiredUse: PropertyUse;
  errorMessage: string;
}

export function validatePropertyDetailsUpdate(
  data: PropertyDetailUpdateInput,
  uses: PropertyUse[],
) {
  const validationErrors: DetailValidationError[] = [
    {
      key: 'residentialDetails',
      requiredUse: PropertyUse.RESIDENTIAL,
      errorMessage: 'Residential details are only valid for residential uses.',
    },
    // TODO: add the rest of the validations
  ];

  for (const error of validationErrors) {
    if (data[error.key] && !uses.includes(error.requiredUse)) {
      throw new BadRequestException(error.errorMessage);
    }
  }
}
