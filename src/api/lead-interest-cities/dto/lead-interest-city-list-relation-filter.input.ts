import { LeadInterestCityWhereInput } from '@/api/lead-interest-cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestCityListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestCityWhereInput)
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  every?: LeadInterestCityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestCityWhereInput)
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  some?: LeadInterestCityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestCityWhereInput)
  @Field(() => LeadInterestCityWhereInput, { nullable: true })
  none?: LeadInterestCityWhereInput;
}
