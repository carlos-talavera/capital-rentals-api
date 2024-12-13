import {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';

@ArgsType()
export class ParticipantsArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => ParticipantWhereUniqueInput, { nullable: true })
  cursor?: ParticipantWhereUniqueInput;

  @IsOptional()
  @Field(() => ParticipantOrderByInput, { nullable: true })
  orderBy?: ParticipantOrderByInput;

  @IsOptional()
  @Field(() => ParticipantWhereInput, { nullable: true })
  where?: ParticipantWhereInput;
}
