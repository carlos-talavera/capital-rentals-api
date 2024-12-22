import {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
} from '@/api/lead-interests/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class LeadInterestsArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => LeadInterestOrderByInput)
  @Field(() => LeadInterestOrderByInput, { nullable: true })
  orderBy?: LeadInterestOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestWhereInput)
  @Field(() => LeadInterestWhereInput, { nullable: true })
  where?: LeadInterestWhereInput;
}
