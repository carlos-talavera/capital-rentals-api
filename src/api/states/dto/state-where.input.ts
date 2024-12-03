import { Field, InputType } from '@nestjs/graphql';
import { CountryWhereInput } from 'src/api/countries/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class StateWhereInput {
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @Field(() => String, { nullable: true })
  uuid?: string;

  @Field(() => StringFilter, { nullable: true })
  name?: StringFilter | string;

  @Field(() => CountryWhereInput, { nullable: true })
  country?: CountryWhereInput;

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
