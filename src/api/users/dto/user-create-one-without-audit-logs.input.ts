import { UserWhereUniqueInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class UserCreateOneWithoutAuditLogsInput {
  @ValidateNested()
  @Type(() => UserWhereUniqueInput)
  @Field(() => UserWhereUniqueInput)
  connect: UserWhereUniqueInput;
}
