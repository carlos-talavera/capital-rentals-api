import {
  EntityOrderByInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from '@/api/entities/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class EntitiesArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => EntityWhereUniqueInput, { nullable: true })
  cursor?: EntityWhereUniqueInput;

  @IsOptional()
  @Field(() => EntityOrderByInput, { nullable: true })
  orderBy?: EntityOrderByInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  where?: EntityWhereInput;
}
