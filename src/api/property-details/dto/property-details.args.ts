import {
  PropertyDetailOrderByInput,
  PropertyDetailWhereInput,
} from '@/api/property-details/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class PropertyDetailsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => PropertyDetailOrderByInput, { nullable: true })
  orderBy?: PropertyDetailOrderByInput;

  @IsOptional()
  @Field(() => PropertyDetailWhereInput, { nullable: true })
  where?: PropertyDetailWhereInput;
}
