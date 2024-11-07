import { Args, Query, Resolver } from '@nestjs/graphql';
import { GraphQLFields, IGraphQLFields } from 'src/shared/decorators';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';
import { StateService } from './state.service';

@Resolver(() => State)
export class StateResolver {
  constructor(private stateService: StateService) {}

  @Query(() => [State])
  async states(
    @Args() args: StatesArgs,
    @GraphQLFields() { fields }: IGraphQLFields<StateSelect>,
  ): Promise<State[]> {
    return this.stateService.findAll(args, fields);
  }
}
