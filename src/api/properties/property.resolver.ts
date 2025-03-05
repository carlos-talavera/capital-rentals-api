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
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { NotFoundException } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) {}

  @Query(() => Property)
  public async property(
    @Args() args: PropertyArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    const response = await this.propertyService.findOne(args, fields, user);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Property])
  public async properties(
    @GraphQLWhere() @Args() args: PropertiesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property[]> {
    return this.propertyService.findAll(args, fields, user);
  }

  @Mutation(() => Property)
  public async listProperty(
    @Args('data') args: PropertyListInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.list(args, fields, user);
  }

  @Mutation(() => Property)
  public async captureProperty(
    @Args('data') args: PropertyCaptureInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.capture(args, fields, user);
  }

  @Mutation(() => Property)
  public async publishProperty(
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.publish(where, fields, user);
  }

  @Mutation(() => Property)
  public async updateProperty(
    @Args('data') args: PropertyUpdateInput,
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.update(args, where, fields, user);
  }

  @Mutation(() => Property)
  public async deleteProperty(
    @Args('where') where: PropertyWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    return this.propertyService.delete(where, fields, user);
  }
}
