import { CityWhereInput } from '@/api/cities/dto';
import { DateTimeFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class LeadInterestCityWhereInput {
  @IsOptional()
  @Field(() => CityWhereInput, { nullable: true })
  city?: CityWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: Date;
}
