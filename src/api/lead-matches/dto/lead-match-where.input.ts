import { Field, InputType } from '@nestjs/graphql';
import { AgencyFindOneWithoutLeadMatchesInput } from 'src/api/agencies/dto';
import { TransactionFindOneWithoutLeadMatchesInput } from 'src/api/transactions/dto';

@InputType()
export class LeadMatchWhereInput {
  @Field(() => TransactionFindOneWithoutLeadMatchesInput)
  transaction?: TransactionFindOneWithoutLeadMatchesInput;

  @Field(() => AgencyFindOneWithoutLeadMatchesInput, { nullable: true })
  agency?: AgencyFindOneWithoutLeadMatchesInput;
}
