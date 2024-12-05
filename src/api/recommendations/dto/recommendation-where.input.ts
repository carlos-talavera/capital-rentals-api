import { Field, InputType } from '@nestjs/graphql';
import { AgencyFindOneWithoutRecommendationsInput } from 'src/api/agencies/dto';
import { TransactionFindOneWithoutRecommendationsInput } from 'src/api/transactions/dto';

@InputType()
export class RecommendationWhereInput {
  @Field(() => TransactionFindOneWithoutRecommendationsInput)
  transaction?: TransactionFindOneWithoutRecommendationsInput;

  @Field(() => AgencyFindOneWithoutRecommendationsInput, { nullable: true })
  agency?: AgencyFindOneWithoutRecommendationsInput;
}
