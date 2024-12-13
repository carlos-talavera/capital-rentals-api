import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class LeadInterestCityOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  _count?: OrderByArg; // * Only possible field for many-to-many relationships in Prisma
}
