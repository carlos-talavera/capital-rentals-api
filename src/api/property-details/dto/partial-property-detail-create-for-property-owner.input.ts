import { AddressCreateInput } from '@/api/addresses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PartialPropertyDetailCreateForPropertyOwnerInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput, { nullable: true })
  address?: AddressCreateInput;
}
