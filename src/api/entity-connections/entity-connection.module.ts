import { AgencyModule } from '@/api/agencies/agency.module';
import { AgentModule } from '@/api/agents/agent.module';
import { EntityConnectionResolver } from '@/api/entity-connections/entity-connection.resolver';
import { EntityConnectionService } from '@/api/entity-connections/entity-connection.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [AgencyModule, AgentModule],
  providers: [EntityConnectionService, EntityConnectionResolver],
})
export class EntityConnectionModule {}
