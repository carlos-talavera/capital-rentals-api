import {
  PropertyOwnerOrderByInput,
  PropertyOwnerWhereInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class PropertyOwnersArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => PropertyOwnerWhereUniqueInput, { nullable: true })
  cursor?: PropertyOwnerWhereUniqueInput;

  @IsOptional()
  @Field(() => PropertyOwnerOrderByInput, { nullable: true })
  orderBy?: PropertyOwnerOrderByInput;

  @IsOptional()
  @Field(() => PropertyOwnerWhereInput, { nullable: true })
  where?: PropertyOwnerWhereInput;
}
