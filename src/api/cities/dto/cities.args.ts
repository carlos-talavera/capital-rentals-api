import { CityOrderByInput, CityWhereInput } from '@/api/cities/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@ArgsType()
export class CitiesArgs {
  @ValidateNested()
  @Type(() => CityWhereInput)
  @Field(() => CityWhereInput)
  where: CityWhereInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CityOrderByInput)
  @Field(() => [CityOrderByInput], { nullable: true })
  orderBy?: CityOrderByInput[];
}
