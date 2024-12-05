import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { AgencyCreateOneForPartnershipInput } from 'src/api/agencies/dto';
import { EntityCreateOneForPartnershipInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateForPartnershipInput {
  @Field(() => EntityCreateOneForPartnershipInput)
  entity: EntityCreateOneForPartnershipInput;

  @IsOptional()
  @Field(() => AgencyCreateOneForPartnershipInput, { nullable: true })
  agency?: AgencyCreateOneForPartnershipInput;
}
