import { TransactionUpdateOneWithoutParticipantsInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsEnum, IsNotIn, IsOptional, ValidateNested } from 'class-validator';
@InputType()
export class ParticipantUpdateInput {
  @ValidateNested()
  @Type(() => TransactionUpdateOneWithoutParticipantsInput)
  @Field(() => TransactionUpdateOneWithoutParticipantsInput)
  transaction: TransactionUpdateOneWithoutParticipantsInput;

  @IsOptional()
  @IsEnum(ParticipantAccessLevel)
  @Field(() => ParticipantAccessLevel, { nullable: true })
  accessLevel?: ParticipantAccessLevel;

  @IsOptional()
  @IsEnum(ParticipantStatus)
  @IsNotIn([ParticipantStatus.REQUESTED, ParticipantStatus.PENDING])
  @Field(() => ParticipantStatus, { nullable: true })
  status?: ParticipantStatus;
}
