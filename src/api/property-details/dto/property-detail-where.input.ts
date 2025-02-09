import { AddressWhereInput } from '@/api/addresses/dto';
import { ResidentialPropertyDetailWhereInput } from '@/api/residential-property-details/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyDetailWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  description?: StringFilter | string;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  lotSquareMeters?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  constructionSquareMeters?: NumberFilter | number;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  parkingSquareMeters?: NumberFilter | number;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressWhereInput)
  @Field(() => AddressWhereInput, { nullable: true })
  address?: AddressWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ResidentialPropertyDetailWhereInput)
  @Field(() => ResidentialPropertyDetailWhereInput, { nullable: true })
  residentialDetails?: ResidentialPropertyDetailWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
