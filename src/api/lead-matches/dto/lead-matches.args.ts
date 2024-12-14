import { LeadMatchWhereInput } from '@/api/lead-matches/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class LeadMatchesArgs {
  @ValidateNested()
  @Type(() => LeadMatchWhereInput)
  @Field(() => LeadMatchWhereInput)
  where: LeadMatchWhereInput;
}
