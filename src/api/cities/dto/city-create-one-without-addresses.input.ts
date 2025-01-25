import { CityWhereUniqueInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class CityCreateOneWithoutAddressesInput {
  @ValidateNested()
  @Type(() => CityWhereUniqueInput)
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
