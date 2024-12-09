import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AuthUser } from 'src/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from 'src/shared/decorators';
import { ParticipantCreateInput, ParticipantsArgs } from './dto';
import { Participant, ParticipantSelect } from './models';
import { ParticipantService } from './participant.service';

@Resolver(() => Participant)
export class ParticipantResolver {
  constructor(private readonly participantService: ParticipantService) {}

  @Query(() => [Participant])
  public async participants(
    @GraphQLWhere() @Args() args: ParticipantsArgs,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
  ): Promise<Participant[]> {
    return this.participantService.findAll(args, fields, user);
  }

  @Mutation(() => Participant)
  public async createParticipant(
    @Args('data') data: ParticipantCreateInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
  ): Promise<Participant> {
    return this.participantService.create(data, fields, user);
  }
}
