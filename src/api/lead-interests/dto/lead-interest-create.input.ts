import { EntityCreateOneWithoutInterestsInput } from '@/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateWithoutLeadInput {
  @Field(() => EntityCreateOneWithoutInterestsInput)
  entity: EntityCreateOneWithoutInterestsInput;
}
