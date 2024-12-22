import {
  EntityConnectionOrderByInput,
  EntityConnectionWhereInput,
  EntityConnectionWhereUniqueInput,
} from '@/api/entity-connections/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class EntityConnectionsArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => EntityConnectionWhereUniqueInput)
  @Field(() => EntityConnectionWhereUniqueInput, { nullable: true })
  cursor?: EntityConnectionWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionOrderByInput)
  @Field(() => EntityConnectionOrderByInput, { nullable: true })
  orderBy?: EntityConnectionOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionWhereInput)
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  where?: EntityConnectionWhereInput;
}
