import { CityCreateOneWithoutPropertyInput } from '@/api/cities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyCreateWithoutOwnerInput {
  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @ValidateNested()
  @Type(() => CityCreateOneWithoutPropertyInput)
  @Field(() => CityCreateOneWithoutPropertyInput)
  city: CityCreateOneWithoutPropertyInput;

  @ValidateNested()
  @Type(() => PropertyDetailCreateForPropertyOwnerInput)
  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
