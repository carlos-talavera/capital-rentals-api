import { AddressUpdateInput } from '@/api/addresses/dto/address-update.input';
import { CityUpdateOneWithoutAddressesInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class AddressUpdateForEntitiesInput extends AddressUpdateInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => CityUpdateOneWithoutAddressesInput)
  @Field(() => CityUpdateOneWithoutAddressesInput, { nullable: true })
  city: CityUpdateOneWithoutAddressesInput;
}
