import { PropertyDetailCreateForPropertyOwnerInput } from '@/api/property-details/dto';
import { IsFile } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsOptional, ValidateNested } from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload-ts';

@InputType()
export abstract class BasePropertyCreateInput {
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse])
  uses: PropertyUse[];

  @IsOptional()
  @IsFile(['jpg', 'png', 'jpeg', 'webp', 'avif'], 10, { each: true })
  @Field(() => [GraphQLUpload], { nullable: true })
  media?: FileUpload[];

  @ValidateNested()
  @Type(() => PropertyDetailCreateForPropertyOwnerInput)
  @Field(() => PropertyDetailCreateForPropertyOwnerInput)
  details: PropertyDetailCreateForPropertyOwnerInput;
}
