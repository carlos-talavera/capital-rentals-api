import { UserWhereUniqueInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UserCreateOneWithoutAuditLogsInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
