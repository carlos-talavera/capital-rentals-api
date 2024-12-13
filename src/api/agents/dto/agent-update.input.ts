import { UserUpdateInput } from '@/api/users/dto';
import { InputType } from '@nestjs/graphql';

@InputType()
export class AgentUpdateInput extends UserUpdateInput {}
