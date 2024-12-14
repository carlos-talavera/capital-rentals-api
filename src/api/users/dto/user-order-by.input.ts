import { EntityOrderByInput } from '@/api/entities/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class UserOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  username?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  email?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  isVerified?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  language?: OrderByArg;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityOrderByInput)
  @Field(() => EntityOrderByInput, { nullable: true })
  entity?: EntityOrderByInput;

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
