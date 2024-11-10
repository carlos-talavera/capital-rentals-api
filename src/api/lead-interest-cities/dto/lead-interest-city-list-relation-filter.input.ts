import { Field, InputType } from '@nestjs/graphql';
import { LeadInterestCityWhereInput } from './';

@InputType()
export class LeadInterestCityListRelationFilter {
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  every?: LeadInterestCityWhereInput;

  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  some?: LeadInterestCityWhereInput;

  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  none?: LeadInterestCityWhereInput;
}
