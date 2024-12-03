import { Field, InputType } from '@nestjs/graphql';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class CountryWhereInput {
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @Field(() => String, { nullable: true })
  uuid?: string;

  @Field(() => StringFilter, { nullable: true })
  name?: StringFilter | string;

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
