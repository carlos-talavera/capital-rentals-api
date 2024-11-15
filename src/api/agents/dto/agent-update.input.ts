import { Field, InputType } from '@nestjs/graphql';
import { EntityUpdateInput } from 'src/api/entities/dto';
import { UserUpdateInput } from 'src/api/users/dto';

@InputType()
export class AgentUpdateInput extends UserUpdateInput {
  @Field(() => EntityUpdateInput)
  entity: EntityUpdateInput;
}
