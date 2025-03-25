import { AddressCreateInput } from '@/api/addresses/dto';
import { EntityCreateInput } from '@/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsNotEmpty, IsString, Length, ValidateNested } from 'class-validator';

@InputType()
export class PropertyOwnerCreateInput extends EntityCreateInput {
  @IsString()
  @IsNotEmpty()
  @Length(9, 20)
  @Field(() => String)
  identityNumber: string;

  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput)
  address: AddressCreateInput;

  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutEntitiesInput)
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;
}
