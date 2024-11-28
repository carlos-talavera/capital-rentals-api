import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { City } from 'src/api/cities/models';
import { Country } from 'src/api/countries/models';

@ObjectType()
export class State {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  name?: string;

  @Field(() => [City])
  cities?: City[];

  @Field(() => Country)
  country?: Country;

  @Field(() => GraphQLISODateTime)
  createdAt?: string;

  @Field(() => GraphQLISODateTime)
  updatedAt?: string;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: string;
}
