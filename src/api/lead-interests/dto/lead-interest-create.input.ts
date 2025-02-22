import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { LeadCreateOneWithoutLeadInterestsInput } from '@/api/leads/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateWithoutLeadInput {
  @ValidateNested()
  @Type(() => LeadCreateOneWithoutLeadInterestsInput)
  @Field(() => LeadCreateOneWithoutLeadInterestsInput)
  entity: LeadCreateOneWithoutLeadInterestsInput;
}
