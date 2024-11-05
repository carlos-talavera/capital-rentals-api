import { ArgsType, Field } from '@nestjs/graphql';
import { UserWhereUniqueInput } from './';

@ArgsType()
export class UserArgs {
  @Field(() => UserWhereUniqueInput)
  where: UserWhereUniqueInput;
}
