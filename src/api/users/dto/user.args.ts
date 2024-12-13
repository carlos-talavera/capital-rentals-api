import { UserWhereUniqueInput } from '@/api/users/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class UserArgs {
  @Field(() => UserWhereUniqueInput)
  where: UserWhereUniqueInput;
}
