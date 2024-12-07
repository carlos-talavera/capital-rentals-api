import { Entity } from 'src/api/entities/models';
import { PropertyDetails, SharedContext } from '.';

export interface CalculationContext extends SharedContext {
  agencyUuid: string;
  propertyDetails: PropertyDetails;
  partnerships: Entity[];
}
