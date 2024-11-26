import { Module } from '@nestjs/common';
import { EntityFilterService } from 'src/shared/modules';
import { EntityService } from '../entities/entity.service';
import { AgentResolver } from './agent.resolver';
import { AgentService } from './agent.service';

// TODO: fix this by moving filter services to query classes
@Module({
  imports: [],
  providers: [AgentService, AgentResolver, EntityService, EntityFilterService],
})
export class AgentModule {}
