import { Field, InputType } from '@nestjs/graphql';

import { EntityWhereUniqueInput } from 'src/api/entities/dto';

@InputType()
export class AgencyFindOneWithoutPropertiesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
