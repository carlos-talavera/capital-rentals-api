import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { EntityUpdateInput } from 'src/api/entities/dto';
import { UserUpdateInput } from 'src/api/users/dto';

@InputType()
export class AgentUpdateInput extends UserUpdateInput {
  @IsOptional()
  @Field(() => EntityUpdateInput, { nullable: true })
  entity?: EntityUpdateInput;
}
