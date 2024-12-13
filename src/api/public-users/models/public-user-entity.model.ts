import { Field, ObjectType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';

@ObjectType()
export class PublicUserEntity {
  @Field(() => String)
  uuid?: string;

  @Field(() => EntityType)
  type?: EntityType;
}
