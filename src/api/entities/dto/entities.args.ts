import {
  EntityOrderByInput,
  EntityWhereInput,
  EntityWhereUniqueInput,
} from '@/api/entities/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class EntitiesArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => EntityWhereUniqueInput)
  @Field(() => EntityWhereUniqueInput, { nullable: true })
  cursor?: EntityWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityOrderByInput)
  @Field(() => EntityOrderByInput, { nullable: true })
  orderBy?: EntityOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  where?: EntityWhereInput;
}
