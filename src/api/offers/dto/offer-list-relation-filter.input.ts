import { OfferWhereInput } from '@/api/offers/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class OfferListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => OfferWhereInput)
  @Field(() => OfferWhereInput, { nullable: true })
  every?: OfferWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferWhereInput)
  @Field(() => OfferWhereInput, { nullable: true })
  some?: OfferWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => OfferWhereInput)
  @Field(() => OfferWhereInput, { nullable: true })
  none?: OfferWhereInput;
}
