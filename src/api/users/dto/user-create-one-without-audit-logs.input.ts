import { Field, InputType } from '@nestjs/graphql';

import { UserWhereUniqueInput } from '.';

@InputType()
export class UserCreateOneWithoutAuditLogsInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
