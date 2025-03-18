import {
  OfferCreateInput,
  OffersArgs,
  OfferUpdateInput,
  OfferWhereUniqueInput,
} from '@/api/offers/dto';
import { Offer, OfferSelect } from '@/api/offers/models';
import { OfferService } from '@/api/offers/offer.service';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Offer)
export class OfferResolver {
  constructor(private readonly offerService: OfferService) {}

  @UseGuards(AuthGuard)
  @Query(() => [Offer])
  public async offers(
    @GraphQLWhere() @Args() args: OffersArgs,
    @GraphQLFields() { fields }: IGraphQLFields<OfferSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Offer[]> {
    return this.offerService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Offer)
  public async createOffer(
    @Args('data') data: OfferCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<OfferSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Offer> {
    return this.offerService.create(data, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Offer)
  public async updateOffer(
    @Args('data') data: OfferUpdateInput,
    @Args('where') where: OfferWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<OfferSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Offer> {
    return this.offerService.update(data, where, fields, session.metadata);
  }
}
