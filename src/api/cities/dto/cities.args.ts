import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { CityOrderByInput, CityWhereInput } from './';

@ArgsType()
export class CitiesArgs {
  @IsOptional()
  @Field(() => CityOrderByInput, { nullable: true })
  orderBy?: CityOrderByInput;

  @IsOptional()
  @Field(() => CityWhereInput, { nullable: true })
  where: CityWhereInput;
}
