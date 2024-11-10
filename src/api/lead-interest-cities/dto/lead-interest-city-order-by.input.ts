import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class LeadInterestCityOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  _count?: OrderByArg; // * Only possible field for many-to-many relationships in Prisma
}
