import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class TransactionCreateOneWithoutAppointmentsInput {
  @ValidateNested()
  @Type(() => TransactionWhereUniqueInput)
  @Field(() => TransactionWhereUniqueInput)
  connect: TransactionWhereUniqueInput;
}
