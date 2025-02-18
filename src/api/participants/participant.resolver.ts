import {
  ParticipantCreateInput,
  ParticipantsArgs,
  ParticipantUpdateInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { Participant, ParticipantSelect } from '@/api/participants/models';
import { ParticipantService } from '@/api/participants/participant.service';
import { AuthUser } from '@/shared/auth/models';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
} from '@/shared/decorators';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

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

  @Mutation(() => Participant)
  public async updateParticipant(
    @Args('data') data: ParticipantUpdateInput,
    @Args('where') where: ParticipantWhereUniqueInput,
    @Args('user') user: AuthUser,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
  ): Promise<Participant> {
    return this.participantService.update(data, where, fields, user);
  }
}
