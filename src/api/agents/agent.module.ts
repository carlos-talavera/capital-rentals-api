import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { AgentResolver } from './agent.resolver';
import { AgentService } from './agent.service';

@Module({
  imports: [],
  providers: [AgentService, AgentResolver, EntityService],
})
export class AgentModule {}
