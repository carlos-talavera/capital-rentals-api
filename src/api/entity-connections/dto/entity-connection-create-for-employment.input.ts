import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneForEmploymentInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForEmploymentInput {
  @Field(() => EntityCreateOneForEmploymentInput)
  entity: EntityCreateOneForEmploymentInput;
}
