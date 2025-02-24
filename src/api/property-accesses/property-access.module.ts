import { AgentModule } from '@/api/agents/agent.module';
import { PropertyAccessValidator } from '@/api/property-accesses/property-access.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [AgentModule],
  providers: [PropertyAccessValidator],
  exports: [PropertyAccessValidator],
})
export class PropertyAccessModule {}
