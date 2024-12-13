import { CityOrderByInput } from '@/api/cities/dto';
import { EntityOrderByInput } from '@/api/entities/dto';
import { PropertyDetailOrderByInput } from '@/api/property-details/dto';
import { PropertyMediaOrderByInput } from '@/api/property-media/dto';
import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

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
  @Field(() => EntityOrderByInput, { nullable: true })
  owner?: EntityOrderByInput;

  @IsOptional()
  @Field(() => PropertyMediaOrderByInput, { nullable: true })
  media?: PropertyMediaOrderByInput;

  @IsOptional()
  @Field(() => CityOrderByInput, { nullable: true })
  city?: CityOrderByInput;

  @IsOptional()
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
