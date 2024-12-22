import {
  UserOrderByInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import { OneOf } from '@/shared/decorators';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
@OneOf(['skip', 'cursor'])
export class UsersArgs {
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @ValidateNested()
  @Type(() => UserWhereUniqueInput)
  @Field(() => UserWhereUniqueInput, { nullable: true })
  cursor?: UserWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserOrderByInput)
  @Field(() => UserOrderByInput, { nullable: true })
  orderBy?: UserOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => UserWhereInput)
  @Field(() => UserWhereInput, { nullable: true })
  where?: UserWhereInput;
}
