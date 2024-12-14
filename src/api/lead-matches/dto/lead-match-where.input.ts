import { AgencyFindOneWithoutLeadMatchesInput } from '@/api/agencies/dto';
import { TransactionFindOneWithoutLeadMatchesInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadMatchWhereInput {
  @ValidateNested()
  @Type(() => TransactionFindOneWithoutLeadMatchesInput)
  @Field(() => TransactionFindOneWithoutLeadMatchesInput)
  transaction?: TransactionFindOneWithoutLeadMatchesInput;

  @ValidateNested()
  @Type(() => AgencyFindOneWithoutLeadMatchesInput)
  @Field(() => AgencyFindOneWithoutLeadMatchesInput, { nullable: true })
  agency?: AgencyFindOneWithoutLeadMatchesInput;
}
