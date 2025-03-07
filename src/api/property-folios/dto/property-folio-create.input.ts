import { Field, InputType } from '@nestjs/graphql';
import { PropertyFolioType } from '@prisma/client';
import { IsEnum, IsNotEmpty, IsString, MaxLength } from 'class-validator';

@InputType()
export class PropertyFolioCreateInput {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  @Field(() => String)
  folio: string;

  @IsEnum(PropertyFolioType)
  @Field(() => PropertyFolioType)
  type: PropertyFolioType;
}
