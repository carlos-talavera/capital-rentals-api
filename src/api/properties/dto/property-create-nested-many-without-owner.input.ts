import { Field, InputType } from '@nestjs/graphql';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { CityCreateNestedOneWithoutPropertyInput } from 'src/api/cities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from 'src/api/property-details/dto';
import { UserCreateNestedOneWithoutPropertiesInput } from 'src/api/users/dto';

@InputType()
export class PropertyCreateNestedManyWithoutOwnerInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String)
  address: string;

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  description: string;

  @Field(() => UserCreateNestedOneWithoutPropertiesInput)
  user: UserCreateNestedOneWithoutPropertiesInput;

  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @Field(() => CityCreateNestedOneWithoutPropertyInput)
  city: CityCreateNestedOneWithoutPropertyInput;

  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
