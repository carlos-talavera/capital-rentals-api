import { EntityWhereUniqueEmailInput } from '@/api/entities/dto';
import { UserCreateInput } from '@/api/users/dto';
import { OneOf } from '@/shared/decorators';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
@OneOf(['connect', 'create'])
export class EntityCreateOneForEmploymentInput {
  @ValidateNested()
  @Type(() => EntityWhereUniqueEmailInput)
  @Field(() => EntityWhereUniqueEmailInput, { nullable: true })
  connect?: EntityWhereUniqueEmailInput;

  @ValidateNested()
  @Type(() => UserCreateInput)
  @Field(() => UserCreateInput, { nullable: true })
  create?: UserCreateInput;
}
