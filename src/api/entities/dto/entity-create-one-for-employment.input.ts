import { EntityWhereUniqueEmailInput } from '@/api/entities/dto';
import { UserCreateInput } from '@/api/users/dto';
import { OneOf } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
@OneOf(['connect', 'create'])
export class EntityCreateOneForEmploymentInput {
  @Field(() => EntityWhereUniqueEmailInput, { nullable: true })
  connect?: EntityWhereUniqueEmailInput;

  @Field(() => UserCreateInput, { nullable: true })
  create?: UserCreateInput;
}
