import { LeadWhereUniqueInput } from '@/api/leads/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class LeadArgs {
  @Field(() => LeadWhereUniqueInput)
  where: LeadWhereUniqueInput;
}
