import { Field, InputType } from '@nestjs/graphql';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class CountryOrderByInput {
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @Field(() => OrderByArg, { nullable: true })
  name?: OrderByArg;

  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
