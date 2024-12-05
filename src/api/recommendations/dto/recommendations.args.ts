import { ArgsType, Field } from '@nestjs/graphql';
import { RecommendationWhereInput } from './';

@ArgsType()
export class RecommendationsArgs {
  @Field(() => RecommendationWhereInput)
  where?: RecommendationWhereInput;
}
