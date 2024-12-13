import { AgencyCreateOneForPartnershipInput } from '@/api/agencies/dto';
import { EntityCreateOneForPartnershipInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class EntityConnectionCreateForPartnershipInput {
  @Field(() => EntityCreateOneForPartnershipInput)
  entity: EntityCreateOneForPartnershipInput;

  @IsOptional()
  @Field(() => AgencyCreateOneForPartnershipInput, { nullable: true })
  agency?: AgencyCreateOneForPartnershipInput;
}
