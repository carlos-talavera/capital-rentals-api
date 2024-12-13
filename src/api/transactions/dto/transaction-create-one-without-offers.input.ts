import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class TransactionCreateOneWithoutOffersInput {
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
