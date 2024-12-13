import { LeadMatchEntity, LeadMatchInfo } from '@/api/lead-matches/models';
import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class LeadMatch {
  @Field(() => LeadMatchEntity, { nullable: true })
  entity?: LeadMatchEntity; // Agent or agency

  @Field(() => [LeadMatchInfo])
  leads?: LeadMatchInfo[];
}
