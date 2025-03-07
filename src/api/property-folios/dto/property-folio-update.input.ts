import { PropertyFolioWhereUniqueInput } from '@/api/property-folios/dto/property-folio-where-unique.input';
import { Field, InputType } from '@nestjs/graphql';
import { PropertyFolioType } from '@prisma/client';
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

@InputType()
export class PropertyFolioUpdateInput extends PropertyFolioWhereUniqueInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String, { nullable: true })
  folio?: string;

  @IsOptional()
  @IsEnum(PropertyFolioType)
  @Field(() => PropertyFolioType, { nullable: true })
  type?: PropertyFolioType;
}
