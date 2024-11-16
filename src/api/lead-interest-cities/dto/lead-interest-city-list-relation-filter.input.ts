import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { LeadInterestCityWhereInput } from './';

@InputType()
export class LeadInterestCityListRelationFilter {
  @IsOptional()
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  every?: LeadInterestCityWhereInput;

  @IsOptional()
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  some?: LeadInterestCityWhereInput;

  @IsOptional()
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  none?: LeadInterestCityWhereInput;
}
