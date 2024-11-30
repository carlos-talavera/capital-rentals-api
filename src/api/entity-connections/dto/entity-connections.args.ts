import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';
import {
  EntityConnectionOrderByInput,
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
} from './';

@ArgsType()
export class EntityConnectionsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => EntityConnectionWhereUniqueInput, { nullable: true })
  cursor?: EntityConnectionWhereUniqueInput;

  @IsOptional()
  @Field(() => EntityConnectionOrderByInput, { nullable: true })
  orderBy?: EntityConnectionOrderByInput;

  @IsOptional()
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  where?: EntityConnectionWhereInput;
}
