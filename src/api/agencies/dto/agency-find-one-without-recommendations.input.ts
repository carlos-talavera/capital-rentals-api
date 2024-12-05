import { Field, InputType } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';

@InputType()
export class AgencyFindOneWithoutRecommendationsInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
