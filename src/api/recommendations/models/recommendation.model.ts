import { Field, ObjectType } from '@nestjs/graphql';
import { RecommendationEntity } from 'src/api/entities/models';
import { RecommendationLead } from 'src/api/leads/models';

@ObjectType()
export class Recommendation {
  @Field(() => RecommendationEntity)
  entity?: RecommendationEntity; // Agent or agency

  @Field(() => [RecommendationLead])
  leads?: RecommendationLead[];

  @Field(() => Boolean)
  isOwn?: boolean;
}
