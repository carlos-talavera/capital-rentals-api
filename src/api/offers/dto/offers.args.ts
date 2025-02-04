import { OfferOrderByInput } from '@/api/offers/dto/offer-order-by.input';
import { OfferWhereUniqueInput } from '@/api/offers/dto/offer-where-unique.input';
import { OfferWhereInput } from '@/api/offers/dto/offer-where.input';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class OffersArgs {
  @ValidateNested()
  @Type(() => OfferWhereInput)
  @Field(() => OfferWhereInput)
  where: OfferWhereInput;

  @IsOptional()
  @Min(0)
  @Field(() => Int, { nullable: true })
  skip?: number;

  @IsOptional()
  @Min(1)
  @Max(50)
  @Field(() => Int, { nullable: true })
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferWhereUniqueInput)
  @Field(() => OfferWhereUniqueInput, { nullable: true })
  cursor?: OfferWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => OfferOrderByInput)
  @Field(() => [OfferOrderByInput], { nullable: true })
  orderBy?: OfferOrderByInput[];
}
