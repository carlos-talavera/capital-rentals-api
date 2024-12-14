import { PublicUserWhereUniqueInput } from '@/api/public-users/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class PublicUserArgs {
  @ValidateNested()
  @Type(() => PublicUserWhereUniqueInput)
  @Field(() => PublicUserWhereUniqueInput)
  where: PublicUserWhereUniqueInput;
}
