import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyOwnerOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  firstName?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  lastName?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  fullName?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  email?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  phone?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  type?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  avatar?: OrderByArg;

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
