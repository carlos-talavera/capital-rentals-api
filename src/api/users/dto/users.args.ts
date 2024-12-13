import {
  UserOrderByInput,
  UserWhereInput,
  UserWhereUniqueInput,
} from '@/api/users/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class UsersArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => UserWhereUniqueInput, { nullable: true })
  cursor?: UserWhereUniqueInput;

  @IsOptional()
  @Field(() => UserOrderByInput, { nullable: true })
  orderBy?: UserOrderByInput;

  @IsOptional()
  @Field(() => UserWhereInput, { nullable: true })
  where?: UserWhereInput;
}
