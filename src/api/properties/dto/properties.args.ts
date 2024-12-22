import {
  PropertyOrderByInput,
  PropertyWhereInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class PropertiesArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => PropertyWhereUniqueInput)
  @Field(() => PropertyWhereUniqueInput, { nullable: true })
  cursor?: PropertyWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOrderByInput)
  @Field(() => PropertyOrderByInput, { nullable: true })
  orderBy?: PropertyOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyWhereInput)
  @Field(() => PropertyWhereInput, { nullable: true })
  where?: PropertyWhereInput;
}
