import { Field, InputType, Int } from '@nestjs/graphql';
import { ParticipantAccessLevel } from '@prisma/client';
import { IsEnum, IsInt, Min } from 'class-validator';
import { EntityCreateNestedOneWithoutParticipantsInput } from 'src/api/entities/dto';

@InputType()
export class ParticipantCreateWithoutTransactionInput {
  @IsEnum(ParticipantAccessLevel)
  @Field(() => ParticipantAccessLevel)
  accessLevel: ParticipantAccessLevel;

  @IsInt()
  @Min(1)
  @Field(() => Int)
  feePercentage: number;

  @Field(() => EntityCreateNestedOneWithoutParticipantsInput)
  entity: EntityCreateNestedOneWithoutParticipantsInput;
}
