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
  @ValidateNested()
  @Type(() => ParticipantWhereInput)
  @Field(() => ParticipantWhereInput)
  where: ParticipantWhereInput;

  @IsOptional()
  @Min(0)
  @Field(() => Int, { nullable: true })
  skip?: number;

  @IsOptional()
  @Min(1)
  @Max(50)
  @Field(() => Int, { nullable: true })
  take?: number;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereUniqueInput)
  @Field(() => ParticipantWhereUniqueInput, { nullable: true })
  cursor?: ParticipantWhereUniqueInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ParticipantOrderByInput)
  @Field(() => [ParticipantOrderByInput], { nullable: true })
  orderBy?: ParticipantOrderByInput[];
}
