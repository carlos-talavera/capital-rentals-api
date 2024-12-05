import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneForPartnershipInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForPartnershipInput {
  @Field(() => EntityCreateOneForPartnershipInput)
  entity: EntityCreateOneForPartnershipInput;
}
