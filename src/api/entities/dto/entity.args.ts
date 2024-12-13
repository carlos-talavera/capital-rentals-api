import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class EntityArgs {
  @Field(() => EntityWhereUniqueInput)
  where: EntityWhereUniqueInput;
}
