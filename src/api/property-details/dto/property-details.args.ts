import {
  PropertyDetailOrderByInput,
  PropertyDetailWhereInput,
} from '@/api/property-details/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class PropertyDetailsArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => PropertyDetailOrderByInput)
  @Field(() => PropertyDetailOrderByInput, { nullable: true })
  orderBy?: PropertyDetailOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailWhereInput)
  @Field(() => PropertyDetailWhereInput, { nullable: true })
  where?: PropertyDetailWhereInput;
}
