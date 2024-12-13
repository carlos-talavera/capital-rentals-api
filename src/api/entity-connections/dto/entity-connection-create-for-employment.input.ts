import { AgencyCreateOneForEmploymentInput } from '@/api/agencies/dto';
import { EntityCreateOneForEmploymentInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class EntityConnectionCreateForEmploymentInput {
  @Field(() => EntityCreateOneForEmploymentInput)
  entity: EntityCreateOneForEmploymentInput;

  @Field(() => AgencyCreateOneForEmploymentInput)
  agency: AgencyCreateOneForEmploymentInput;
}
