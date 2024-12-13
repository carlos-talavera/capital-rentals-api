import {
  LeadOrderByInput,
  LeadWhereInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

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
  @Field(() => LeadWhereUniqueInput, { nullable: true })
  cursor?: LeadWhereUniqueInput;

  @IsOptional()
  @Field(() => LeadOrderByInput, { nullable: true })
  orderBy?: LeadOrderByInput;

  @IsOptional()
  @Field(() => LeadWhereInput, { nullable: true })
  where?: LeadWhereInput;
}
