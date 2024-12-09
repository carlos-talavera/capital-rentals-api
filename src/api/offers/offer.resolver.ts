import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import {
  OfferCreateInput,
  OfferUpdateInput,
  OfferWhereUniqueInput,
} from './dto';
import { Offer, OfferSelect } from './models';
import { OfferService } from './offer.service';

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
