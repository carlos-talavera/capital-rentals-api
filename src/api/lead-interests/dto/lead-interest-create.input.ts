import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutInterestsInput } from 'src/api/entities/dto';
import { LeadInterestCreateNestedManyWithoutLeadInput } from './lead-interest-create-nested-many-without-lead.input';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateNestedManyWithoutLeadInput {
  @Field(() => EntityCreateNestedOneWithoutInterestsInput)
  entity: EntityCreateNestedOneWithoutInterestsInput;
}
