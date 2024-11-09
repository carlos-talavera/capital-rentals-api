import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CityOrderByInput } from 'src/api/cities/dto';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class LeadInterestCityOrderByInput {
  @IsOptional()
  @Field(() => CityOrderByInput, { nullable: true })
  city?: CityOrderByInput;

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
