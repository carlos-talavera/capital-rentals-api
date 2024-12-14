import { LeadWhereUniqueInput } from '@/api/leads/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class LeadArgs {
  @ValidateNested()
  @Type(() => LeadWhereUniqueInput)
  @Field(() => LeadWhereUniqueInput)
  where: LeadWhereUniqueInput;
}
