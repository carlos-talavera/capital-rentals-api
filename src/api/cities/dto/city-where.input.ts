import { Field, InputType } from '@nestjs/graphql';
import { StateWhereInput } from 'src/api/states/dto';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class CityWhereInput {
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @Field(() => String, { nullable: true })
  uuid?: string;

  @Field(() => StringFilter, { nullable: true })
  name?: StringFilter;

  @Field(() => StateWhereInput, { nullable: true })
  state?: StateWhereInput;

  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
