import { PublicUserWhereUniqueInput } from '@/api/public-users/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class PublicUserArgs {
  @Field(() => PublicUserWhereUniqueInput)
  where: PublicUserWhereUniqueInput;
}
