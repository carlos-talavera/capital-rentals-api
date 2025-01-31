import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionStatus } from '@prisma/client';
import { IsEnum, IsInt, IsNotIn, IsOptional, Min } from 'class-validator';

@InputType()
export class TransactionUpdateInput {
  @IsOptional()
  @IsEnum(TransactionStatus)
  @IsNotIn([TransactionStatus.RESERVED, TransactionStatus.IN_PROGRESS])
  @Field(() => TransactionStatus, { nullable: true })
  status?: TransactionStatus;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  feePercentage?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Field(() => Int, { nullable: true })
  maxTenants?: number;
}
