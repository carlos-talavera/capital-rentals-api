import { Field, InputType, Int } from '@nestjs/graphql';
import { OfferStatus } from '@prisma/client';
import { IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { TransactionUpdateOneWithoutOffersInput } from 'src/api/transactions/dto';

@InputType()
export class OfferUpdateInput {
  @Field(() => TransactionUpdateOneWithoutOffersInput)
  transaction: TransactionUpdateOneWithoutOffersInput;

  @IsEnum(OfferStatus)
  @Field(() => OfferStatus)
  status: OfferStatus;

  @IsOptional()
  @IsInt()
  @Min(100)
  @Field(() => Int, { nullable: true })
  amount?: number;
}
