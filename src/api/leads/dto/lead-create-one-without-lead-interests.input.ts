import { LeadWhereUniqueInput } from '@/api/leads/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadCreateOneWithoutLeadInterestsInput {
  @ValidateNested()
  @Type(() => LeadWhereUniqueInput)
  @Field(() => LeadWhereUniqueInput)
  connect: LeadWhereUniqueInput;
}
