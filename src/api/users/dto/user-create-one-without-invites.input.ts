import { UserWhereUniqueInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class UserCreateOneWithoutInvitesInput {
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
