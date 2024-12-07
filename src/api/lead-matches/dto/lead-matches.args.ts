import { ArgsType, Field } from '@nestjs/graphql';
import { LeadMatchWhereInput } from '.';

@ArgsType()
export class LeadMatchesArgs {
  @Field(() => LeadMatchWhereInput)
  where?: LeadMatchWhereInput;
}
