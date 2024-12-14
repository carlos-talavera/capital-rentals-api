import type { LeadInterestCityCreateWithoutLeadInterestInput } from '@/api/lead-interest-cities/dto';

export function formatCitiesForConnection(
  cities: string[],
): LeadInterestCityCreateWithoutLeadInterestInput[] {
  return cities.map((cityUuid) => ({
    city: {
      connect: {
        uuid: cityUuid,
      },
    },
  }));
}
