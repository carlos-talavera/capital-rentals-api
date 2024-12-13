import { CityWhereUniqueInput } from '@/api/cities/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class CityCreateOneWithoutLeadInterestCitiesInput {
  @Field(() => CityWhereUniqueInput)
  connect: CityWhereUniqueInput;
}
