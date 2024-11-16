import { NotFoundException } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { PropertiesArgs, PropertyArgs } from './dto';
import { Property, PropertySelect } from './models';
import { PropertyService } from './property.service';

@Resolver(() => Property)
export class PropertyResolver {
  constructor(private propertyService: PropertyService) {}

  @Query(() => Property)
  async property(
    @Args() args: PropertyArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property> {
    const response = await this.propertyService.findOne(args, fields);

    if (!response) {
      throw new NotFoundException();
    }

    return response;
  }

  @Query(() => [Property])
  async properties(
    @Args() args: PropertiesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<PropertySelect>,
  ): Promise<Property[]> {
    return this.propertyService.findAll(args, fields);
  }
}
