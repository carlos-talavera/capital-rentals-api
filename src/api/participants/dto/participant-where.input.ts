import { EntityWhereInput } from '@/api/entities/dto';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class ParticipantWhereInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereUniqueInput)
  @Field(() => TransactionWhereUniqueInput, { nullable: true })
  transaction?: TransactionWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ParticipantWhereInput)
  @Field(() => [ParticipantWhereInput], { nullable: true })
  OR?: ParticipantWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => ParticipantAccessLevel, { nullable: true })
  accessLevel?: ParticipantAccessLevel;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  feePercentage?: NumberFilter | number;

  @IsOptional()
  @Field(() => ParticipantStatus, { nullable: true })
  status?: ParticipantStatus;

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
