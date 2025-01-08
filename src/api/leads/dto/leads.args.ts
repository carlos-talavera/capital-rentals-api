import {
  LeadOrderByInput,
  LeadWhereInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class LeadsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadWhereUniqueInput)
  @Field(() => LeadWhereUniqueInput, { nullable: true })
  cursor?: LeadWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => LeadOrderByInput)
  @Field(() => [LeadOrderByInput], { nullable: true })
  orderBy?: LeadOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadWhereInput)
  @Field(() => LeadWhereInput, { nullable: true })
  where?: LeadWhereInput;
}
