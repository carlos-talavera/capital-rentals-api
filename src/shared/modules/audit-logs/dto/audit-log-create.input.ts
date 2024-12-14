import { UserCreateOneWithoutAuditLogsInput } from '@/api/users/dto';
import { ModelIds } from '@/shared/modules/audit-logs/types';
import { Field, InputType } from '@nestjs/graphql';
import { Action, ModelType } from '@prisma/client';
import { InputJsonValue } from '@prisma/client/runtime/library';
import { Type } from 'class-transformer';
import { IsEnum, IsObject, ValidateNested } from 'class-validator';

@InputType()
export class AuditLogCreateInput {
  @IsEnum(ModelType)
  @Field(() => ModelType)
  modelType: ModelType;

  @Field(() => Object)
  modelIds: ModelIds;

  @IsEnum(Action)
  @Field(() => Action)
  action: Action;

  @IsObject()
  @Field(() => Object)
  originalData: InputJsonValue;

  @IsObject()
  @Field(() => Object)
  modifiedData: InputJsonValue;

  @ValidateNested()
  @Type(() => UserCreateOneWithoutAuditLogsInput)
  @Field(() => UserCreateOneWithoutAuditLogsInput)
  user: UserCreateOneWithoutAuditLogsInput;
}
