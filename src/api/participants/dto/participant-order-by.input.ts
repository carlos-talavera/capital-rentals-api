import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { UserOrderByInput } from 'src/api/users/dto';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class ParticipantOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  accessLevel?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  feePercentage?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  status?: OrderByArg;

  @IsOptional()
  @Field(() => UserOrderByInput, { nullable: true })
  user?: UserOrderByInput;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
