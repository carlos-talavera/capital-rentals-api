import { EntityWhereInput } from '@/api/entities/dto';
import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Language } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class UserWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  emailPasswordId?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  username?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  email?: StringFilter | string;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  isVerified?: BooleanFilter | boolean;

  @IsOptional()
  @Field(() => Language, { nullable: true })
  language?: Language;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserWhereInput)
  @Field(() => UserWhereInput, { nullable: true })
  invitedBy?: UserWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
