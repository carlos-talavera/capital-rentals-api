import { StatesArgs } from '@/api/states/dto';
import { State, StateSelect } from '@/api/states/models';
import { StateService } from '@/api/states/state.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => State)
export class StateResolver {
  constructor(private readonly stateService: StateService) {}

  @Query(() => [State])
  public async states(
    @GraphQLWhere() @Args() args: StatesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<StateSelect>,
  ): Promise<State[]> {
    if (!args?.where?.country?.uuid) {
      throw new Error('You must provide a country uuid');
    }

    return this.stateService.findAll(args, fields, user);
  }
}
