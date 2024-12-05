import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneForPartnershipWithoutConnectionsInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForPartnershipInput {
  @Field(() => EntityCreateOneForPartnershipWithoutConnectionsInput)
  entity: EntityCreateOneForPartnershipWithoutConnectionsInput;
}
