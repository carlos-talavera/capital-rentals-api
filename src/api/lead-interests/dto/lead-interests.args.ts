import {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class LeadInterestsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereUniqueInput)
  @Field(() => LeadInterestWhereUniqueInput, { nullable: true })
  cursor?: LeadInterestWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LeadInterestOrderByInput)
  @Field(() => [LeadInterestOrderByInput], { nullable: true })
  orderBy?: LeadInterestOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereInput)
  @Field(() => LeadInterestWhereInput, { nullable: true })
  where?: LeadInterestWhereInput;
}
