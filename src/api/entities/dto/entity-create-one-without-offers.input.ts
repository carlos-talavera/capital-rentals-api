import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from '.';

@InputType()
export class EntityCreateOneWithoutOffersInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
