import { InputType } from '@nestjs/graphql';
import { UserCreateInput } from 'src/api/users/dto';

@InputType()
export class AgentCreateInput extends UserCreateInput {}
