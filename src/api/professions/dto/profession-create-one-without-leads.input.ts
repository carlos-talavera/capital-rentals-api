import { Field, InputType } from '@nestjs/graphql';

import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { ProfessionWhereUniqueInput } from '.';

@InputType()
export class ProfessionCreateOneWithoutLeadsInput {
  @ValidateNested()
  @Type(() => ProfessionWhereUniqueInput)
  @Field(() => ProfessionWhereUniqueInput)
  connect: ProfessionWhereUniqueInput;
}
