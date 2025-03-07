import { PropertyWhereInput } from '@/api/properties/dto';
import { NumberFilter, StringFilter } from '@/shared/modules';
import { Field, GraphQLISODateTime, InputType } from '@nestjs/graphql';
import { PropertyFolioType } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyFolioWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  folio?: StringFilter | string;

  @IsOptional()
  @Field(() => PropertyFolioType, { nullable: true })
  type?: PropertyFolioType;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyWhereInput)
  @Field(() => PropertyWhereInput, { nullable: true })
  property?: PropertyWhereInput;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  createdAt?: Date;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  updatedAt?: Date;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
