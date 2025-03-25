import { AddressCreateInput } from '@/api/addresses/dto';
import { EntityCreateInput } from '@/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import {
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  ValidateNested,
} from 'class-validator';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @Length(9, 20)
  @Field(() => String, { nullable: true })
  identityNumber?: string;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressCreateInput)
  @Field(() => AddressCreateInput, { nullable: true })
  address?: AddressCreateInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutEntitiesInput)
  @Field(() => ProfessionCreateOneWithoutEntitiesInput, { nullable: true })
  profession?: ProfessionCreateOneWithoutEntitiesInput;
}
