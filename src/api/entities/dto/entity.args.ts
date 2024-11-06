import { ArgsType, Field } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from './';

@ArgsType()
export class EntityArgs {
  @Field(() => EntityWhereUniqueInput)
  where: EntityWhereUniqueInput;
}
