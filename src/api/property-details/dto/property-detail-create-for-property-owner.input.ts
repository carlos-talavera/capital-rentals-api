import { AddressCreateInput } from '@/api/addresses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyDetailCreateForPropertyOwnerInput {
  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput)
  address: AddressCreateInput;
}
