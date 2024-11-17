import { Field, InputType, Int } from '@nestjs/graphql';
import { ParticipantAccessLevel, ParticipantStatus } from '@prisma/client';
import { IsEnum, IsNumber, Min } from 'class-validator';
import { UserCreateNestedOneWithoutParticipantsInput } from 'src/api/users/dto';

@InputType()
export class ParticipantCreateInput {
  @IsEnum(ParticipantAccessLevel)
  @Field(() => ParticipantAccessLevel)
  accessLevel: ParticipantAccessLevel;

  @IsNumber()
  @Min(1)
  @Field(() => Int)
  feePercentage: number;

  @IsEnum(ParticipantStatus)
  @Field(() => ParticipantStatus)
  status: ParticipantStatus;

  @Field(() => UserCreateNestedOneWithoutParticipantsInput)
  user: UserCreateNestedOneWithoutParticipantsInput;
}
