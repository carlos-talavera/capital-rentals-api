import { Field, InputType, Int } from '@nestjs/graphql';
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { CityCreateNestedOneWithoutPropertyInput } from 'src/api/cities/dto';
import { EntityCreateNestedOneWithoutPropertiesInput } from 'src/api/entities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from 'src/api/property-details/dto';
import { UserCreateNestedOneWithoutPropertiesInput } from 'src/api/users/dto';

@InputType()
export class PropertyCreateInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(70)
  @Field(() => String)
  address: string;

  @IsString()
  @IsNotEmpty()
  @Field(() => String)
  description: string;

  @IsNumber()
  @Min(100)
  @Field(() => Int)
  price: number;

  @Field(() => UserCreateNestedOneWithoutPropertiesInput)
  user: UserCreateNestedOneWithoutPropertiesInput;

  @Field(() => EntityCreateNestedOneWithoutPropertiesInput)
  owner: EntityCreateNestedOneWithoutPropertiesInput;

  @Field(() => [GraphQLUpload])
  media: GraphQLUpload[];

  @Field(() => CityCreateNestedOneWithoutPropertyInput)
  city: CityCreateNestedOneWithoutPropertyInput;

  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
