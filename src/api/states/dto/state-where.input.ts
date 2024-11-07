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
  id?: NumberFilter;

  @Field(() => StringFilter, { nullable: true })
  name?: StringFilter;

  @Field(() => CountryWhereInput)
  country: CountryWhereInput; // Mandatory, because you can only get the states of a country

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
