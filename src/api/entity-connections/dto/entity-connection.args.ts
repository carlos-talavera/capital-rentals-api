import { ArgsType, Field } from '@nestjs/graphql';
import { EntityConnectionWhereUniqueInput } from './';

@ArgsType()
export class EntityConnectionArgs {
  @Field(() => EntityConnectionWhereUniqueInput)
  where: EntityConnectionWhereUniqueInput;
}
