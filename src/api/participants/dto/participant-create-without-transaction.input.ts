import { EntityCreateOneWithoutParticipantsInput } from '@/api/entities/dto';
import { Field, InputType, Int } from '@nestjs/graphql';
import { ParticipantAccessLevel } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, Min, ValidateNested } from 'class-validator';

@InputType()
export class ParticipantCreateWithoutTransactionInput {
  @IsEnum(ParticipantAccessLevel)
  @Field(() => ParticipantAccessLevel)
  accessLevel: ParticipantAccessLevel;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  feePercentage: number;

  @ValidateNested()
  @Type(() => EntityCreateOneWithoutParticipantsInput)
  @Field(() => EntityCreateOneWithoutParticipantsInput)
  entity: EntityCreateOneWithoutParticipantsInput;
}
