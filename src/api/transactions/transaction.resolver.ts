import {
  TransactionArgs,
  TransactionCompleteDataInput,
  TransactionCreateInput,
  TransactionsArgs,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { Transaction, TransactionSelect } from '@/api/transactions/models';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Transaction)
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

  @Query(() => Transaction)
  public async transaction(
    @Args() args: TransactionArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction> {
    const response = await this.transactionService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Transaction])
  public async transactions(
    @GraphQLWhere() @Args() args: TransactionsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction[]> {
    return this.transactionService.findAll(args, fields, user);
  }

  @Mutation(() => Transaction)
  public async createTransaction(
    @Args('data') data: TransactionCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction> {
    return this.transactionService.create(data, fields, user);
  }

  @Mutation(() => Transaction)
  public async completeTransactionData(
    @Args('data') data: TransactionCompleteDataInput,
    @Args('where') where: TransactionWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction> {
    return this.transactionService.completeData(data, where, fields, user);
  }

  @Mutation(() => Transaction)
  public async updateTransaction(
    @Args('data') data: TransactionUpdateInput,
    @Args('where') where: TransactionWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction> {
    return this.transactionService.update(data, where, fields, user);
  }

  @Mutation(() => Transaction)
  public async deleteTransaction(
    @Args('where') where: TransactionWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
  ): Promise<Transaction> {
    return this.transactionService.delete(where, fields, user);
  }
}
