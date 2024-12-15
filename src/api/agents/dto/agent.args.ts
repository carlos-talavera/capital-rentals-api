import { AgentWhereUniqueInput } from '@/api/agents/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class AgentArgs {
  @ValidateNested()
  @Type(() => AgentWhereUniqueInput)
  @Field(() => AgentWhereUniqueInput)
  where: AgentWhereUniqueInput;
}
