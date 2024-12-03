import { Field, InputType } from '@nestjs/graphql';

import { PropertyWhereUniqueInput } from '.';

@InputType()
export class PropertyCreateOneWithoutTransactionsInput {
  @Field(() => PropertyWhereUniqueInput)
  connect: PropertyWhereUniqueInput;
}
