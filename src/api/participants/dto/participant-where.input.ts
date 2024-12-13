import { EntityWhereInput } from '@/api/entities/dto';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { DateTimeFilter, NumberFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class ParticipantWhereInput {
  @Field(() => TransactionWhereUniqueInput)
  transaction: TransactionWhereUniqueInput;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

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
