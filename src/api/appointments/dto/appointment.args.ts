import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { AppointmentWhereUniqueInput } from './appointment-where-unique.input';

@ArgsType()
export class AppointmentArgs {
  @ValidateNested()
  @Type(() => AppointmentWhereUniqueInput)
  @Field(() => AppointmentWhereUniqueInput)
  where: AppointmentWhereUniqueInput;
}
