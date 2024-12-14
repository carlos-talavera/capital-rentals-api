import { CityOrderByInput, CityWhereInput } from '@/api/cities/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@ArgsType()
export class CitiesArgs {
  @IsOptional()
  @ValidateNested()
  @Type(() => CityOrderByInput)
  @Field(() => CityOrderByInput, { nullable: true })
  orderBy?: CityOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => CityWhereInput)
  @Field(() => CityWhereInput, { nullable: true })
  where: CityWhereInput;
}
