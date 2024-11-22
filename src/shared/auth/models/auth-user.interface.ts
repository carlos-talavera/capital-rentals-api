import { Field, InputType } from '@nestjs/graphql';
import { EntityType } from '@prisma/client';

// TODO: leave only IAuthUser and rename it to AuthUser when auth is implemented
// TODO: for now we're using an input type just so GraphQL doesn't complain about the interface

interface IAuthEntity {
  uuid: string;
  type: EntityType;
}

interface IAuthUser {
  uuid: string;
  entity: {
    uuid: string;
    type: EntityType;
  };
}

@InputType()
class AuthEntity implements IAuthEntity {
  @Field(() => String)
  uuid: string;

  @Field(() => EntityType)
  type: EntityType;
}

@InputType()
export class AuthUser implements IAuthUser {
  @Field(() => String)
  uuid: string;

  @Field(() => AuthEntity)
  entity: AuthEntity;
}
