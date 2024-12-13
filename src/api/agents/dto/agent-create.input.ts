import { UserCreateInput } from '@/api/users/dto';
import { InputType } from '@nestjs/graphql';

@InputType()
export class AgentCreateInput extends UserCreateInput {}
