import { EntityOrderByInput } from '@/api/entities/dto';
import { PropertyDetailOrderByInput } from '@/api/property-details/dto';
import { PropertyMediaOrderByInput } from '@/api/property-media/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  code?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  cadastralPlan?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  cadastralNumber?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  parcelNumber?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  mortgageLien?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  lienHolder?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  phone?: OrderByArg;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityOrderByInput)
  @Field(() => EntityOrderByInput, { nullable: true })
  owner?: EntityOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyMediaOrderByInput)
  @Field(() => PropertyMediaOrderByInput, { nullable: true })
  media?: PropertyMediaOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyDetailOrderByInput)
  @Field(() => PropertyDetailOrderByInput, { nullable: true })
  details?: PropertyDetailOrderByInput;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
