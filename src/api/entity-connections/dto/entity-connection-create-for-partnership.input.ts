import { AgencyCreateOneForPartnershipInput } from '@/api/agencies/dto';
import { EntityCreateOneForPartnershipInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class EntityConnectionCreateForPartnershipInput {
  @ValidateNested()
  @Type(() => EntityCreateOneForPartnershipInput)
  @Field(() => EntityCreateOneForPartnershipInput)
  entity: EntityCreateOneForPartnershipInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => AgencyCreateOneForPartnershipInput)
  @Field(() => AgencyCreateOneForPartnershipInput, { nullable: true })
  agency?: AgencyCreateOneForPartnershipInput;
}
