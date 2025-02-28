import { TransactionCreateOneWithoutAppointmentInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsDateString, ValidateNested } from 'class-validator';

@InputType()
export class AppointmentCreateInput {
  @ValidateNested()
  @Field(() => TransactionCreateOneWithoutAppointmentInput)
  @Type(() => TransactionCreateOneWithoutAppointmentInput)
  transaction: TransactionCreateOneWithoutAppointmentInput;

  @IsDateString()
  @Field(() => String)
  scheduledAt: Date;
}
