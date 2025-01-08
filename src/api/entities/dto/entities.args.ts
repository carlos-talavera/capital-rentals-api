import {
  EntityOrderByInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from '@/api/entities/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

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
  @ValidateNested()
  @Type(() => EntityWhereUniqueInput)
  @Field(() => EntityWhereUniqueInput, { nullable: true })
  cursor?: EntityWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EntityOrderByInput)
  @Field(() => [EntityOrderByInput], { nullable: true })
  orderBy?: EntityOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  where?: EntityWhereInput;
}
