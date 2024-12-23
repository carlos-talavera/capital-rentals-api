import {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from '@/api/participants/dto';
import { ArgsType, Field, Int } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, Max, Min, ValidateNested } from 'class-validator';

@ArgsType()
export class ParticipantsArgs {
  @IsOptional()
  @Field(() => Int, { nullable: true })
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereUniqueInput)
  @Field(() => ParticipantWhereUniqueInput, { nullable: true })
  cursor?: ParticipantWhereUniqueInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantOrderByInput)
  @Field(() => ParticipantOrderByInput, { nullable: true })
  orderBy?: ParticipantOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereInput)
  @Field(() => ParticipantWhereInput, { nullable: true })
  where?: ParticipantWhereInput;
}
