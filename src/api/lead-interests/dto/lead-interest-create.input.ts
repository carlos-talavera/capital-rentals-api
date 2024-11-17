import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutInterestsInput } from 'src/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from './';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateWithoutLeadInput {
  @Field(() => EntityCreateNestedOneWithoutInterestsInput)
  entity: EntityCreateNestedOneWithoutInterestsInput;
}
