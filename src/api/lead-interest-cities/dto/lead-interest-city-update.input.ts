import { Field, InputType, Int } from '@nestjs/graphql';
import { Min } from 'class-validator';

@InputType()
export class LeadInterestCityUpdateInput {
  @Min(1)
  @Field(() => Int)
  cityId: number;
}
