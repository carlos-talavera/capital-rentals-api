import {
  TransactionArgs,
  TransactionCreateDraftInput,
  TransactionCreateInput,
  TransactionsArgs,
  TransactionUpdateInput,
  TransactionWhereUniqueInput,
} from '@/api/transactions/dto';
import { Transaction, TransactionSelect } from '@/api/transactions/models';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Transaction)
export class TransactionResolver {
  constructor(private readonly transactionService: TransactionService) {}

  @UseGuards(AuthGuard)
  @Query(() => Transaction)
  public async transaction(
    @Args() args: TransactionArgs,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction> {
    const response = await this.transactionService.findOne(
      args,
      fields,
      session.metadata,
    );

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @UseGuards(AuthGuard)
  @Query(() => [Transaction])
  public async transactions(
    @GraphQLWhere() @Args() args: TransactionsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction[]> {
    return this.transactionService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Transaction)
  public async createDraftTransaction(
    @Args('data') data: TransactionCreateDraftInput,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction> {
    return this.transactionService.createDraft(data, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Transaction)
  public async createTransaction(
    @Args('data') data: TransactionCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction> {
    return this.transactionService.create(data, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Transaction)
  public async updateTransaction(
    @Args('data') data: TransactionUpdateInput,
    @Args('where') where: TransactionWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction> {
    return this.transactionService.update(
      data,
      where,
      fields,
      session.metadata,
    );
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Transaction)
  public async deleteTransaction(
    @Args('where') where: TransactionWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<TransactionSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Transaction> {
    return this.transactionService.delete(where, fields, session.metadata);
  }
}
