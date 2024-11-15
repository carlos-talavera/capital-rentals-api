import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { UserCreateInput } from 'src/api/users/dto';

@InputType()
export class AgentCreateInput extends UserCreateInput {
  @Field(() => EntityCreateInput)
  entity: EntityCreateInput;
}
