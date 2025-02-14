import {
  EntityConnectionOrderByInput,
  EntityConnectionWhereUniqueInput,
  ProcessedConnectionWhereInput,
} from '@/api/entity-connections/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class ProcessedConnectionsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionWhereUniqueInput)
  @Field(() => EntityConnectionWhereUniqueInput, { nullable: true })
  cursor?: EntityConnectionWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EntityConnectionOrderByInput)
  @Field(() => [EntityConnectionOrderByInput], { nullable: true })
  orderBy?: EntityConnectionOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => ProcessedConnectionWhereInput)
  @Field(() => ProcessedConnectionWhereInput, { nullable: true })
  where?: ProcessedConnectionWhereInput;
}
