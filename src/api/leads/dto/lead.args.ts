import { ArgsType, Field } from '@nestjs/graphql';
import { LeadWhereUniqueInput } from './';

@ArgsType()
export class LeadArgs {
  @Field(() => LeadWhereUniqueInput)
  where: LeadWhereUniqueInput;
}
