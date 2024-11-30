import { Args, Query, Resolver } from '@nestjs/graphql';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';
import { StateService } from './state.service';

@Resolver(() => State)
export class StateResolver {
  constructor(private stateService: StateService) {}

  @Query(() => [State])
  async states(
    @GraphQLWhere() @Args() args: StatesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<StateSelect>,
  ): Promise<State[]> {
    if (!args?.where?.country?.id) {
      throw new Error('You must provide a country id');
    }

    return this.stateService.findAll(args, fields);
  }
}
