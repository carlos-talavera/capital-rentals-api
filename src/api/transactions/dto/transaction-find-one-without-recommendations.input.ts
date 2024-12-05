import { Field, InputType } from '@nestjs/graphql';

import { TransactionWhereUniqueInput } from '.';

@InputType()
export class TransactionFindOneWithoutRecommendationsInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
