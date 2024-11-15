import { Module } from '@nestjs/common';
import { AgentResolver } from './agent.resolver';
import { AgentService } from './agent.service';

@Module({
  imports: [],
  providers: [AgentService, AgentResolver],
})
export class AgentModule {}
