import { EntityCreateInput } from '@/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { ProfessionCreateOneWithoutLeadsInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutLeadsInput)
  @Field(() => ProfessionCreateOneWithoutLeadsInput)
  profession: ProfessionCreateOneWithoutLeadsInput;

  @ValidateNested()
  @Type(() => LeadInterestCreateWithoutLeadInput)
  @Field(() => LeadInterestCreateWithoutLeadInput)
  interests: LeadInterestCreateWithoutLeadInput;
}
