import { Field, InputType } from '@nestjs/graphql';

import { ProfessionWhereUniqueInput } from './';

@InputType()
export class ProfessionCreateOneWithoutEntitiesInput {
  @Field(() => ProfessionWhereUniqueInput)
  connect: ProfessionWhereUniqueInput;
}
