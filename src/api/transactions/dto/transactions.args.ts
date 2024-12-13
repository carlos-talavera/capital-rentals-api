import {
  TransactionOrderByInput,
  TransactionWhereInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class TransactionsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => TransactionWhereUniqueInput, { nullable: true })
  cursor?: TransactionWhereUniqueInput;

  @IsOptional()
  @Field(() => TransactionOrderByInput, { nullable: true })
  orderBy?: TransactionOrderByInput;

  @IsOptional()
  @Field(() => TransactionWhereInput, { nullable: true })
  where?: TransactionWhereInput;
}
