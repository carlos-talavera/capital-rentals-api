import { Field, InputType } from '@nestjs/graphql';

import { ProfessionWhereUniqueInput } from './';

@InputType()
export class ProfessionUpdateOneRequiredWithoutEntitiesNestedInput {
  @Field(() => ProfessionWhereUniqueInput)
  connect: ProfessionWhereUniqueInput;
}
