import { Field, InputType } from '@nestjs/graphql';

import { ValidateIf } from 'class-validator';
import { UserCreateInput } from 'src/api/users/dto';
import { EntityWhereUniqueEmailInput } from '.';

@InputType()
export class EntityCreateOneForEmploymentWithoutConnectionsInput {
  @ValidateIf((o) => !o.create)
  @Field(() => EntityWhereUniqueEmailInput, { nullable: true })
  connect?: EntityWhereUniqueEmailInput;

  @ValidateIf((o) => !o.connect)
  @Field(() => UserCreateInput, { nullable: true })
  create?: UserCreateInput;
}
