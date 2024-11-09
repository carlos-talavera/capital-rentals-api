import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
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
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  username?: StringFilter;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  email?: StringFilter;

  @IsOptional()
  @Field(() => BooleanFilter, { nullable: true })
  isVerified?: BooleanFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
