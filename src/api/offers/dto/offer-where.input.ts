import { EntityWhereInput } from '@/api/entities/dto';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Currency, OfferStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class OfferWhereInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereUniqueInput)
  @Field(() => TransactionWhereUniqueInput, { nullable: true })
  transaction?: TransactionWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => OfferWhereInput)
  @Field(() => [OfferWhereInput], { nullable: true })
  OR?: OfferWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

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
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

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
