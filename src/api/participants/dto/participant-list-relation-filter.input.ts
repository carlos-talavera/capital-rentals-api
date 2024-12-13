import { ParticipantWhereInput } from '@/api/participants/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class ParticipantListRelationFilter {
  @IsOptional()
  @Field(() => ParticipantWhereInput, { nullable: true })
  every?: ParticipantWhereInput;

  @IsOptional()
  @Field(() => ParticipantWhereInput, { nullable: true })
  some?: ParticipantWhereInput;

  @IsOptional()
  @Field(() => ParticipantWhereInput, { nullable: true })
  none?: ParticipantWhereInput;
}
