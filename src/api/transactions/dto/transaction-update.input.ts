import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotIn,
  IsOptional,
  Min,
} from 'class-validator';

@InputType()
export class TransactionUpdateInput {
  @IsOptional()
  @IsEnum(TransactionStatus)
  @IsNotIn([TransactionStatus.RESERVED, TransactionStatus.IN_PROGRESS])
  @Field(() => TransactionStatus, { nullable: true })
  status?: TransactionStatus;

  @IsOptional()
  @IsEnum(TransactionType)
  @Field(() => TransactionType, { nullable: true })
  type: TransactionType;

  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  expireAt: string;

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
