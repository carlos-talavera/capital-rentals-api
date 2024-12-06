import { Field, InputType } from '@nestjs/graphql';
import { IsOptional, IsUUID } from 'class-validator';
import * as GraphQLUpload from 'graphql-upload/GraphQLUpload.js';
import { PropertyDetailUpdateForPropertyOwnerInput } from 'src/api/property-details/dto';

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
  @Field(() => PropertyDetailUpdateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailUpdateForPropertyOwnerInput;
}
