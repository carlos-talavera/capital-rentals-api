import { AgencyFindOneWithoutLeadMatchesInput } from '@/api/agencies/dto';
import { TransactionFindOneWithoutLeadMatchesInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LeadMatchWhereInput {
  @Field(() => TransactionFindOneWithoutLeadMatchesInput)
  transaction?: TransactionFindOneWithoutLeadMatchesInput;

  @Field(() => AgencyFindOneWithoutLeadMatchesInput, { nullable: true })
  agency?: AgencyFindOneWithoutLeadMatchesInput;
}
