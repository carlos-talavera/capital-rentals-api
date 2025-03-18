import {
  PropertyOwnerArgs,
  PropertyOwnersArgs,
  PropertyOwnerUpdateInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import {
  PropertyOwner,
  PropertyOwnerSelect,
} from '@/api/property-owners/models';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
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

@Resolver(() => PropertyOwner)
export class PropertyOwnerResolver {
  constructor(private readonly propertyOwnerService: PropertyOwnerService) {}

  @UseGuards(AuthGuard)
  @Query(() => PropertyOwner)
  public async propertyOwner(
    @Args() args: PropertyOwnerArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<PropertyOwner> {
    const response = await this.propertyOwnerService.findOne(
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
  @Query(() => [PropertyOwner])
  public async propertyOwners(
    @GraphQLWhere() @Args() args: PropertyOwnersArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<PropertyOwner[]> {
    return this.propertyOwnerService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => PropertyOwner)
  public async updatePropertyOwner(
    @Args('data') data: PropertyOwnerUpdateInput,
    @Args('where') where: PropertyOwnerWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<PropertyOwner> {
    return this.propertyOwnerService.update(
      data,
      where,
      fields,
      session.metadata,
    );
  }

  @UseGuards(AuthGuard)
  @Mutation(() => PropertyOwner)
  public async deletePropertyOwner(
    @Args('where') where: PropertyOwnerWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertyOwnerSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<PropertyOwner> {
    return this.propertyOwnerService.delete(where, fields, session.metadata);
  }
}
