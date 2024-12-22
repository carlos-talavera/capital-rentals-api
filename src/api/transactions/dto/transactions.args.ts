import {
  TransactionOrderByInput,
  TransactionWhereInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class TransactionsArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => TransactionWhereUniqueInput)
  @Field(() => TransactionWhereUniqueInput, { nullable: true })
  cursor?: TransactionWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionOrderByInput)
  @Field(() => TransactionOrderByInput, { nullable: true })
  orderBy?: TransactionOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereInput)
  @Field(() => TransactionWhereInput, { nullable: true })
  where?: TransactionWhereInput;
}
