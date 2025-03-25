import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCaptureInput,
  PropertyListInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import { PropertyService } from '@/api/properties/property.service';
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

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @UseGuards(AuthGuard)
  @Query(() => Property)
  public async property(
    @Args() args: PropertyArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    const response = await this.propertyService.findOne(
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
  @Query(() => [Property])
  public async properties(
    @GraphQLWhere() @Args() args: PropertiesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property[]> {
    return this.propertyService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Property)
  public async listProperty(
    @Args('data') args: PropertyListInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    return this.propertyService.list(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Property)
  public async captureProperty(
    @Args('data') args: PropertyCaptureInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    return this.propertyService.capture(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Property)
  public async publishProperty(
    @Args('where') where: PropertyWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    return this.propertyService.publish(where, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Property)
  public async updateProperty(
    @Args('data') args: PropertyUpdateInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    return this.propertyService.update(args, where, fields, session.metadata);
  }

  @Mutation(() => Property)
  public async publicUpdateProperty(
    @Args('data') args: PropertyUpdateInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.update(args, where, fields, null);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Property)
  public async deleteProperty(
    @Args('where') where: PropertyWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Property> {
    return this.propertyService.delete(where, fields, session.metadata);
  }
}
