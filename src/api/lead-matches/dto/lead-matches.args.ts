import { LeadMatchWhereInput } from '@/api/lead-matches/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class LeadMatchesArgs {
  @Field(() => LeadMatchWhereInput)
  where?: LeadMatchWhereInput;
}
