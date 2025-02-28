import { EntityWhereInput } from '@/api/entities/dto';
import { TransactionWhereInput } from '@/api/transactions/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class AppointmentWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => AppointmentWhereInput)
  @Field(() => [AppointmentWhereInput], { nullable: true })
  OR?: AppointmentWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  scheduledAt?: DateTimeFilter | Date;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => TransactionWhereInput)
  @Field(() => TransactionWhereInput, { nullable: true })
  transaction?: TransactionWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
