import { Field, InputType } from '@nestjs/graphql';
import { AgencyCreateOneForEmploymentInput } from 'src/api/agencies/dto';
import { EntityCreateOneForEmploymentInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForEmploymentInput {
  @Field(() => EntityCreateOneForEmploymentInput)
  entity: EntityCreateOneForEmploymentInput;

  @Field(() => AgencyCreateOneForEmploymentInput)
  agency: AgencyCreateOneForEmploymentInput;
}
