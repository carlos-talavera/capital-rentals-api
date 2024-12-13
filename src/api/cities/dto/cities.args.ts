import { CityOrderByInput, CityWhereInput } from '@/api/cities/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@ArgsType()
export class CitiesArgs {
  @IsOptional()
  @Field(() => CityOrderByInput, { nullable: true })
  orderBy?: CityOrderByInput;

  @IsOptional()
  @Field(() => CityWhereInput, { nullable: true })
  where: CityWhereInput;
}
