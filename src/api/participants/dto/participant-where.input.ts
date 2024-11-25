import { Field, InputType } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { EntityWhereInput } from 'src/api/entities/dto';
import {
  DateTimeFilter,
  NumberFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class ParticipantWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => ParticipantAccessLevel, { nullable: true })
  accessLevel?: ParticipantAccessLevel;

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  feePercentage?: NumberFilter;

  @IsOptional()
  @Field(() => ParticipantStatus, { nullable: true })
  status?: ParticipantStatus;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
