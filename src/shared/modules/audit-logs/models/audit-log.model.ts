import { User } from '@/api/users/models';
import { ModelIds } from '@/shared/modules/audit-logs/types';
import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Action, ModelType } from '@prisma/client';
import { JsonValue } from '@prisma/client/runtime/library';

@ObjectType()
export class AuditLog {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => ModelType)
  modelType?: ModelType;

  @Field(() => Object)
  modelIds?: ModelIds;

  @Field(() => Action)
  action?: Action;

  @Field(() => Object)
  originalData?: JsonValue;

  @Field(() => Object)
  modifiedData?: JsonValue;

  @Field(() => User)
  user?: User;
}
