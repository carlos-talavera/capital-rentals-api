import { ParticipantWhereInput } from '@/api/participants/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class ParticipantListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereInput)
  @Field(() => ParticipantWhereInput, { nullable: true })
  every?: ParticipantWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereInput)
  @Field(() => ParticipantWhereInput, { nullable: true })
  some?: ParticipantWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => ParticipantWhereInput)
  @Field(() => ParticipantWhereInput, { nullable: true })
  none?: ParticipantWhereInput;
}
