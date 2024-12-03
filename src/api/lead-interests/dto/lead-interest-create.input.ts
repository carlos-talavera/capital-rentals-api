import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneWithoutInterestsInput } from 'src/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from './';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateWithoutLeadInput {
  @Field(() => EntityCreateOneWithoutInterestsInput)
  entity: EntityCreateOneWithoutInterestsInput;
}
