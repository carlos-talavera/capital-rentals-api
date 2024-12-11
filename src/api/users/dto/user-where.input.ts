import { Field, InputType } from '@nestjs/graphql';
import { Language } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { EntityWhereInput } from 'src/api/entities/dto';
import {
  BooleanFilter,
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class UserWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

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
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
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
