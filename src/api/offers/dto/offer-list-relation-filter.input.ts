import { OfferWhereInput } from '@/api/offers/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class OfferListRelationFilter {
  @IsOptional()
  @Field(() => OfferWhereInput, { nullable: true })
  every?: OfferWhereInput;

  @IsOptional()
  @Field(() => OfferWhereInput, { nullable: true })
  some?: OfferWhereInput;

  @IsOptional()
  @Field(() => OfferWhereInput, { nullable: true })
  none?: OfferWhereInput;
}
