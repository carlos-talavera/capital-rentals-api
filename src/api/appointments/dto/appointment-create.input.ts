import { LeadCreateOneWithoutAppointmentsInput } from '@/api/leads/dto';
import { TransactionCreateOneWithoutAppointmentsInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsDateString, ValidateNested } from 'class-validator';

@InputType()
export class AppointmentCreateInput {
  @ValidateNested()
  @Field(() => TransactionCreateOneWithoutAppointmentsInput)
  @Type(() => TransactionCreateOneWithoutAppointmentsInput)
  transaction: TransactionCreateOneWithoutAppointmentsInput;

  @ValidateNested()
  @Type(() => LeadCreateOneWithoutAppointmentsInput)
  @Field(() => LeadCreateOneWithoutAppointmentsInput)
  entity: LeadCreateOneWithoutAppointmentsInput;

  @IsDateString()
  @Field(() => String)
  scheduledAt: Date;
}
