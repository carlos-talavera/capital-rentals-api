import { PropertyDetailUpdateForPropertyOwnerInput } from '@/api/property-details/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, IsUUID, ValidateNested } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';

@InputType()
export class PropertyUpdateInput {
  @IsOptional()
  @Field(() => [GraphQLUpload], { nullable: true })
  mediaToAdd?: GraphQLUpload[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  mediaToRemove?: string[];

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailUpdateForPropertyOwnerInput)
  @Field(() => PropertyDetailUpdateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailUpdateForPropertyOwnerInput;
}
