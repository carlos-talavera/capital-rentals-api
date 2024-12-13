import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class TransactionArgs {
  @Field(() => TransactionWhereUniqueInput)
  where: TransactionWhereUniqueInput;
}
