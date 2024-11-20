import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { Entity } from 'src/api/entities/models';

@ObjectType()
export class Participant {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => ParticipantAccessLevel)
  accessLevel?: ParticipantAccessLevel;

  @Field(() => Int)
  feePercentage?: number;

  @Field(() => ParticipantStatus)
  status?: ParticipantStatus;

  @Field(() => Entity)
  entity?: Entity;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
