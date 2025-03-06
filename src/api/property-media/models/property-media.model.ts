import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyMediaType } from '@prisma/client';

@ObjectType()
export class PropertyMedia {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  url?: string;

  @Field(() => PropertyMediaType)
  type?: PropertyMediaType;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
