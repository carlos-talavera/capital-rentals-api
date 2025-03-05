import { OfferUpdateForTransactionPriceInput } from '@/api/offers/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { TransactionStatus, TransactionType } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsInt,
  IsNotIn,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
export class TransactionUpdateInput {
  @IsOptional()
  @IsEnum(TransactionStatus)
  @IsNotIn([
    TransactionStatus.DRAFT,
    TransactionStatus.RESERVED,
    TransactionStatus.IN_PROGRESS,
  ])
  @Field(() => TransactionStatus, { nullable: true })
  status?: TransactionStatus;

  @IsOptional()
  @IsEnum(TransactionType)
  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @IsOptional()
  @IsDateString()
  @Field(() => String, { nullable: true })
  expireDate?: string;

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

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferUpdateForTransactionPriceInput)
  @Field(() => OfferUpdateForTransactionPriceInput, { nullable: true })
  price?: OfferUpdateForTransactionPriceInput;
}
