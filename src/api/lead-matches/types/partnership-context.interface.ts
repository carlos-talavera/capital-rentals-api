import { LeadMatchEntitySelect } from 'src/api/entities/models';
import { LeadMatchWhereInput } from '../dto';
import { SharedContext } from './shared-context.interface';

export interface PartnershipContext extends SharedContext {
  where: LeadMatchWhereInput;
  entitySelect: LeadMatchEntitySelect;
}
