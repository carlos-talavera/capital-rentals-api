import { Module } from '@nestjs/common';
import { AgentModule } from '../agents/agent.module';
import { PropertyAccessService } from './property-access.service';

@Module({
  imports: [AgentModule],
  providers: [PropertyAccessService],
  exports: [PropertyAccessService],
})
export class PropertyAccessModule {}
