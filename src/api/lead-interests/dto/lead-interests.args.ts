import {
  LeadInterestOrderByInput,
  LeadInterestWhereInput,
} from '@/api/lead-interests/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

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
  @Field(() => LeadInterestOrderByInput, { nullable: true })
  orderBy?: LeadInterestOrderByInput;

  @IsOptional()
  @Field(() => LeadInterestWhereInput, { nullable: true })
  where?: LeadInterestWhereInput;
}
