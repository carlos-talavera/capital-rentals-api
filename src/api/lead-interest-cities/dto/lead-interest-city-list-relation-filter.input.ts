import { LeadInterestCityWhereInput } from '@/api/lead-interest-cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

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
