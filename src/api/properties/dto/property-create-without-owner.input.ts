import { Field, InputType } from '@nestjs/graphql';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { CityCreateOneWithoutPropertyInput } from 'src/api/cities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from 'src/api/property-details/dto';

@InputType()
export class PropertyCreateWithoutOwnerInput {
  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @Field(() => CityCreateOneWithoutPropertyInput)
  city: CityCreateOneWithoutPropertyInput;

  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
