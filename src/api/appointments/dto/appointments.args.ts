import {
  AppointmentOrderByInput,
  AppointmentWhereInput,
  AppointmentWhereUniqueInput,
} from '@/api/appointments/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class AppointmentsArgs {
  @IsOptional()
  @Min(0)
  @Field(() => Int, { nullable: true })
  skip?: number;

  @IsOptional()
  @Min(1)
  @Max(50)
  @Field(() => Int, { nullable: true })
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => AppointmentWhereUniqueInput)
  @Field(() => AppointmentWhereUniqueInput, { nullable: true })
  cursor?: AppointmentWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => AppointmentOrderByInput)
  @Field(() => [AppointmentOrderByInput], { nullable: true })
  orderBy?: AppointmentOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => AppointmentWhereInput)
  @Field(() => AppointmentWhereInput, { nullable: true })
  where?: AppointmentWhereInput;
}
