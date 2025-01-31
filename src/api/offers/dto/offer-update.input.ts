import { TransactionUpdateOneWithoutOffersInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { OfferStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, ValidateNested } from 'class-validator';

@InputType()
export class OfferUpdateInput {
  @ValidateNested()
  @Type(() => TransactionUpdateOneWithoutOffersInput)
  @Field(() => TransactionUpdateOneWithoutOffersInput)
  transaction: TransactionUpdateOneWithoutOffersInput;

  @IsEnum(OfferStatus)
  @Field(() => OfferStatus)
  status: OfferStatus;
}
