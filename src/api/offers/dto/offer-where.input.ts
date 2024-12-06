import { Field, InputType } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { EntityWhereInput } from 'src/api/entities/dto';
import { TransactionWhereInput } from 'src/api/transactions/dto';
import { DateTimeFilter, NumberFilter } from 'src/shared/modules/filters/dto';

@InputType()
export class OfferWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  amount?: NumberFilter | number;

  @IsOptional()
  @Field(() => Currency, { nullable: true })
  currency?: Currency;

  @IsOptional()
  @Field(() => OfferStatus, { nullable: true })
  status?: OfferStatus;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @Field(() => TransactionWhereInput, { nullable: true })
  transaction?: TransactionWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
