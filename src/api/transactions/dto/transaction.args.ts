import { ArgsType, Field } from '@nestjs/graphql';
import { TransactionWhereUniqueInput } from './';

@ArgsType()
export class TransactionArgs {
  @Field(() => TransactionWhereUniqueInput)
  where: TransactionWhereUniqueInput;
}
