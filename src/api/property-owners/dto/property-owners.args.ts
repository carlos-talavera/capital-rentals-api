import {
  PropertyOwnerOrderByInput,
  PropertyOwnerWhereInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class PropertyOwnersArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => PropertyOwnerWhereUniqueInput)
  @Field(() => PropertyOwnerWhereUniqueInput, { nullable: true })
  cursor?: PropertyOwnerWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOwnerOrderByInput)
  @Field(() => PropertyOwnerOrderByInput, { nullable: true })
  orderBy?: PropertyOwnerOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOwnerWhereInput)
  @Field(() => PropertyOwnerWhereInput, { nullable: true })
  where?: PropertyOwnerWhereInput;
}
