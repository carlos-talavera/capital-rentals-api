import { Field, InputType } from '@nestjs/graphql';

import { PropertyWhereUniqueInput } from './';

@InputType()
export class PropertyCreateNestedOneWithoutTransactionsInput {
  @Field(() => PropertyWhereUniqueInput)
  connect: PropertyWhereUniqueInput;
}
