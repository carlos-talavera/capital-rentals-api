import { Field, InputType } from '@nestjs/graphql';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class CountryWhereInput {
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @Field(() => String, { nullable: true })
  uuid?: string;

  @Field(() => StringFilter, { nullable: true })
  name?: StringFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
