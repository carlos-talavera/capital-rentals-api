import { EntityUpdateInput } from '@/api/entities/dto';
import { InputType } from '@nestjs/graphql';

@InputType()
export class AgencyUpdateInput extends EntityUpdateInput {}
