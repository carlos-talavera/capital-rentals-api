import { CityCreateOneWithoutPropertyInput } from '@/api/cities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyCreateWithoutOwnerInput {
  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @Field(() => CityCreateOneWithoutPropertyInput)
  city: CityCreateOneWithoutPropertyInput;

  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
