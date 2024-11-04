import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { User } from 'src/api/users/models';
import { ParticipantAccessLevel, ParticipantStatus } from 'src/shared/types';

@ObjectType()
export class Participant {
  @Field(() => Int)
  id?: number;

  @Field(() => ParticipantAccessLevel)
  accessLevel?: ParticipantAccessLevel;

  @Field(() => Int)
  feePercentage?: number;

  @Field(() => ParticipantStatus)
  status?: ParticipantStatus;

  @Field(() => User)
  user?: User;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
