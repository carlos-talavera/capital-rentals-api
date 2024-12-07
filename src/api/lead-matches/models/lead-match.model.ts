import { Field, ObjectType } from '@nestjs/graphql';
import { LeadMatchEntity, LeadMatchInfo } from './';

@ObjectType()
export class LeadMatch {
  @Field(() => LeadMatchEntity, { nullable: true })
  entity?: LeadMatchEntity; // Agent or agency

  @Field(() => [LeadMatchInfo])
  leads?: LeadMatchInfo[];
}
