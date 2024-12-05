import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneForEmploymentWithoutConnectionsInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForEmploymentInput {
  @Field(() => EntityCreateOneForEmploymentWithoutConnectionsInput)
  entity: EntityCreateOneForEmploymentWithoutConnectionsInput;
}
