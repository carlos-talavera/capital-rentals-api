import { Field, ObjectType } from '@nestjs/graphql';
import { PublicUserEntity } from './';

@ObjectType()
export class PublicUser {
  @Field(() => String)
  uuid?: string;

  @Field(() => PublicUserEntity)
  entity?: PublicUserEntity;
}
