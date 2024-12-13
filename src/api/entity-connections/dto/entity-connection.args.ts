import { EntityConnectionWhereUniqueInput } from '@/api/entity-connections/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class EntityConnectionArgs {
  @Field(() => EntityConnectionWhereUniqueInput)
  where: EntityConnectionWhereUniqueInput;
}
