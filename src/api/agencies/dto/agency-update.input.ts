import { InputType } from '@nestjs/graphql';
import { EntityUpdateInput } from 'src/api/entities/dto';

@InputType()
export class AgencyUpdateInput extends EntityUpdateInput {}
