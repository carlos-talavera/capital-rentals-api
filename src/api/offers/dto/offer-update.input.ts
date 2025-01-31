import { TransactionUpdateOneWithoutOffersInput } from '@/api/transactions/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { OfferStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsOptional,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
export class OfferUpdateInput {
  @ValidateNested()
  @Type(() => TransactionUpdateOneWithoutOffersInput)
  @Field(() => TransactionUpdateOneWithoutOffersInput)
  transaction: TransactionUpdateOneWithoutOffersInput;

  @IsOptional()
  @IsEnum(OfferStatus)
  @Field(() => OfferStatus, { nullable: true })
  status?: OfferStatus;

  @IsOptional()
  @IsInt()
  @Min(100)
  @Field(() => Int, { nullable: true })
  amount?: number;
}
