import { EntityWhereUniqueEmailInput } from '@/api/entities/dto';
import { UserCreateInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';

import { ValidateIf } from 'class-validator';

@InputType()
export class EntityCreateOneForEmploymentInput {
  @ValidateIf((o) => !o.create)
  @Field(() => EntityWhereUniqueEmailInput, { nullable: true })
  connect?: EntityWhereUniqueEmailInput;

  @ValidateIf((o) => !o.connect)
  @Field(() => UserCreateInput, { nullable: true })
  create?: UserCreateInput;
}
