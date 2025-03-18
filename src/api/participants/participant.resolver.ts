import {
  ParticipantCreateInput,
  ParticipantsArgs,
  ParticipantUpdateInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { Participant, ParticipantSelect } from '@/api/participants/models';
import { ParticipantService } from '@/api/participants/participant.service';
import { AuthGuard } from '@/shared/auth/auth.guard';
import {
  GraphQLFields,
  GraphQLWhere,
  IGraphQLFields,
  Session,
} from '@/shared/decorators';
import { SessionWithMetadata } from '@/shared/types';
import { UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';

@Resolver(() => Participant)
export class ParticipantResolver {
  constructor(private readonly participantService: ParticipantService) {}

  @UseGuards(AuthGuard)
  @Query(() => [Participant])
  public async participants(
    @GraphQLWhere() @Args() args: ParticipantsArgs,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Participant[]> {
    return this.participantService.findAll(args, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Participant)
  public async createParticipant(
    @Args('data') data: ParticipantCreateInput,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Participant> {
    return this.participantService.create(data, fields, session.metadata);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Participant)
  public async updateParticipant(
    @Args('data') data: ParticipantUpdateInput,
    @Args('where') where: ParticipantWhereUniqueInput,
    @GraphQLFields() { fields }: IGraphQLFields<ParticipantSelect>,
    @Session() session: SessionWithMetadata,
  ): Promise<Participant> {
    return this.participantService.update(
      data,
      where,
      fields,
      session.metadata,
    );
  }
}
