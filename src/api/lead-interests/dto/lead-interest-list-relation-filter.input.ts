import { LeadInterestWhereInput } from '@/api/lead-interests/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadInterestListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereInput)
  @Field(() => LeadInterestWhereInput, { nullable: true })
  every?: LeadInterestWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereInput)
  @Field(() => LeadInterestWhereInput, { nullable: true })
  some?: LeadInterestWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereInput)
  @Field(() => LeadInterestWhereInput, { nullable: true })
  none?: LeadInterestWhereInput;
}
