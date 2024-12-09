import { Args, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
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
  constructor(private readonly stateService: StateService) {}

  @Query(() => [State])
  public async states(
    @GraphQLWhere() @Args() args: StatesArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<StateSelect>,
  ): Promise<State[]> {
    if (!args?.where?.country?.id) {
      throw new Error('You must provide a country id');
    }

    return this.stateService.findAll(args, fields, user);
  }
}
