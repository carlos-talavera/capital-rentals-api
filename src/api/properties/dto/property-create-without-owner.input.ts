import { AgencyCreateOneWithoutPropertiesInput } from '@/api/agencies/dto';
import { CityCreateOneWithoutPropertyInput } from '@/api/cities/dto';
import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyPurpose } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsOptional, ValidateNested } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyCreateWithoutOwnerInput {
  @IsEnum(PropertyPurpose, { each: true })
  @Field(() => [PropertyPurpose])
  purposes: PropertyPurpose[];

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

  @IsOptional()
  @ValidateNested()
  @Type(() => AgencyCreateOneWithoutPropertiesInput)
  @Field(() => AgencyCreateOneWithoutPropertiesInput)
  agency?: AgencyCreateOneWithoutPropertiesInput;
}
