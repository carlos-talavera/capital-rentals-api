import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CityWhereInput } from 'src/api/cities/dto';
import { DateTimeFilter } from 'src/shared/modules/filters/common/dto';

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
