import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { LeadInterestCreateNestedOneWithoutLeadInput } from 'src/api/lead-interests/dto';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @Field(() => LeadInterestCreateNestedOneWithoutLeadInput)
  interests: LeadInterestCreateNestedOneWithoutLeadInput;
}
