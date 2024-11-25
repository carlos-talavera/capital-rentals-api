import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class PropertyMediaWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  url?: StringFilter;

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
