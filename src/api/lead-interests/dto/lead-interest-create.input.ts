import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutInterestsInput } from 'src/api/entities/dto';
import { LeadInterestCreateNestedOneWithoutLeadInput } from './';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateNestedOneWithoutLeadInput {
  @Field(() => EntityCreateNestedOneWithoutInterestsInput)
  entity: EntityCreateNestedOneWithoutInterestsInput;
}
