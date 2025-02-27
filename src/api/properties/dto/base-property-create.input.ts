import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsOptional, ValidateNested } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export abstract class BasePropertyCreateInput {
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse])
  uses: PropertyUse[];

  @IsOptional()
  @Field(() => GraphQLUpload, { nullable: true })
  media?: GraphQLUpload;

  @ValidateNested()
  @Type(() => PropertyDetailCreateForPropertyOwnerInput)
  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
