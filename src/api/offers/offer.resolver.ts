import {
  OfferCreateInput,
  OfferUpdateInput,
  OfferWhereUniqueInput,
} from '@/api/offers/dto';
import { Offer, OfferSelect } from '@/api/offers/models';
import { OfferService } from '@/api/offers/offer.service';
import { AuthUser } from '@/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from '@/shared/decorators';
import { Args, Mutation, Resolver } from '@nestjs/graphql';

@Resolver(() => Offer)
export class OfferResolver {
  constructor(private readonly offerService: OfferService) {}

  @Mutation(() => Offer)
  public async createOffer(
    @Args('data') data: OfferCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<OfferSelect>,
  ): Promise<Offer> {
    return this.offerService.create(data, fields, user);
  }

  @Mutation(() => Offer)
  public async updateOffer(
    @Args('data') data: OfferUpdateInput,
    @Args('where') where: OfferWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<OfferSelect>,
  ): Promise<Offer> {
    return this.offerService.update(data, where, fields, user);
  }
}
