import { PropertyCreateOneWithoutTransactionsInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class TransactionCreateDraftInput {
  @ValidateNested()
  @Type(() => PropertyCreateOneWithoutTransactionsInput)
  @Field(() => PropertyCreateOneWithoutTransactionsInput)
  property: PropertyCreateOneWithoutTransactionsInput;
}
