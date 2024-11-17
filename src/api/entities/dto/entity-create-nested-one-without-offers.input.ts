import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from './';

@InputType()
export class EntityCreateNestedOneWithoutOffersInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
