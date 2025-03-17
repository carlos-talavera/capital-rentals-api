import { PropertyDetailUpdateForPropertyOwnerInput } from '@/api/property-details/dto';
import {
  PropertyFolioCreateInput,
  PropertyFolioUpdateInput,
} from '@/api/property-folios/dto';
import { PropertyOwnerCreateInput } from '@/api/property-owners/dto';
import { TransactionUpdateDraftInput } from '@/api/transactions/dto';
import { IsFile } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Matches,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { FileUpload, GraphQLUpload } from 'graphql-upload-ts';

@InputType()
export class PropertyUpdateInput {
  @IsOptional()
  @IsEnum(PropertyUse, { each: true })
  @Field(() => [PropertyUse], { nullable: true })
  uses?: PropertyUse[];

  @IsOptional()
  @IsString()
  @Matches(/^\+\d{8,15}$/)
  @Field(() => String, { nullable: true })
  phone?: string;

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  mortgageLien?: boolean;

  @IsOptional()
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  lienHolder?: string;

  @IsOptional()
  @IsFile(['jpg', 'png', 'jpeg', 'webp', 'avif'], 10, {
    each: true,
  })
  @Field(() => [GraphQLUpload], { nullable: true })
  imageMediaToAdd?: FileUpload[];

  @IsOptional()
  @IsFile(['pdf'], 10, {
    each: true,
  })
  @Field(() => [GraphQLUpload], { nullable: true })
  documentMediaToAdd?: FileUpload[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  mediaToRemove?: string[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PropertyFolioCreateInput)
  @Field(() => [PropertyFolioCreateInput], { nullable: true })
  foliosToAdd?: PropertyFolioCreateInput[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => PropertyFolioUpdateInput)
  @Field(() => [PropertyFolioUpdateInput], { nullable: true })
  foliosToUpdate?: PropertyFolioUpdateInput[];

  @IsOptional()
  @IsUUID(null, { each: true })
  @Field(() => [String], { nullable: true })
  foliosToRemove?: string[];

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyOwnerCreateInput)
  @Field(() => PropertyOwnerCreateInput, { nullable: true })
  owner?: PropertyOwnerCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionUpdateDraftInput)
  @Field(() => TransactionUpdateDraftInput, { nullable: true })
  transaction?: TransactionUpdateDraftInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailUpdateForPropertyOwnerInput)
  @Field(() => PropertyDetailUpdateForPropertyOwnerInput, { nullable: true })
  details?: PropertyDetailUpdateForPropertyOwnerInput;
}
