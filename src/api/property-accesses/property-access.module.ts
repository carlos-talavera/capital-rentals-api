import { AgentModule } from '@/api/agents/agent.module';
import { PropertyAccessService } from '@/api/property-accesses/property-access.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [AgentModule],
  providers: [PropertyAccessService],
  exports: [PropertyAccessService],
})
export class PropertyAccessModule {}
