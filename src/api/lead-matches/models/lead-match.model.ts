import { Field, ObjectType } from '@nestjs/graphql';
import { LeadMatchEntity } from 'src/api/entities/models';
import { LeadMatchInfo } from 'src/api/leads/models';

@ObjectType()
export class LeadMatch {
  @Field(() => LeadMatchEntity, { nullable: true })
  entity?: LeadMatchEntity; // Agent or agency

  @Field(() => [LeadMatchInfo])
  leads?: LeadMatchInfo[];
}
