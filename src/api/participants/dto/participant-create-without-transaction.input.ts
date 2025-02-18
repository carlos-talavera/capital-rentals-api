import { EntityCreateOneWithoutParticipantsInput } from '@/api/entities/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsInt,
  IsOptional,
  IsUUID,
  Max,
  Min,
  ValidateNested,
} from 'class-validator';

@InputType()
class ParticipantFee {
  @IsOptional()
  @IsUUID()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsInt()
  @Min(1)
  @Max(100)
  @Field(() => Int)
  feePercentage: number;
}

@InputType()
export class ParticipantCreateWithoutTransactionInput {
  @IsEnum(ParticipantAccessLevel)
  @Field(() => ParticipantAccessLevel)
  accessLevel: ParticipantAccessLevel;

  @IsOptional()
  @IsEnum(ParticipantStatus)
  @Field(() => ParticipantStatus, { nullable: true })
  status?: ParticipantStatus;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ParticipantFee)
  @Field(() => [ParticipantFee])
  participantFees: ParticipantFee[];

  @ValidateNested()
  @Type(() => EntityCreateOneWithoutParticipantsInput)
  @Field(() => EntityCreateOneWithoutParticipantsInput)
  entity: EntityCreateOneWithoutParticipantsInput;
}
