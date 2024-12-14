import { EntityCreateOneWithoutInterestsInput } from '@/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestCreateInput extends LeadInterestCreateWithoutLeadInput {
  @ValidateNested()
  @Type(() => EntityCreateOneWithoutInterestsInput)
  @Field(() => EntityCreateOneWithoutInterestsInput)
  entity: EntityCreateOneWithoutInterestsInput;
}
