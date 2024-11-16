import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CityOrderByInput } from 'src/api/cities/dto';
import { EntityOrderByInput } from 'src/api/entities/dto';
import { PropertyDetailOrderByInput } from 'src/api/property-details/dto';
import { PropertyMediaOrderByInput } from 'src/api/property-media/dto';
import { UserOrderByInput } from 'src/api/users/dto';
import { OrderByArg } from 'src/shared/utils';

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
  address?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  description?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  price?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  code?: OrderByArg;

  @IsOptional()
  @Field(() => UserOrderByInput, { nullable: true })
  user?: UserOrderByInput;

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
