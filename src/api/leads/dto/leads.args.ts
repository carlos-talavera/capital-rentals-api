import {
  LeadOrderByInput,
  LeadWhereInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class LeadsArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => LeadWhereUniqueInput)
  @Field(() => LeadWhereUniqueInput, { nullable: true })
  cursor?: LeadWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadOrderByInput)
  @Field(() => LeadOrderByInput, { nullable: true })
  orderBy?: LeadOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadWhereInput)
  @Field(() => LeadWhereInput, { nullable: true })
  where?: LeadWhereInput;
}
