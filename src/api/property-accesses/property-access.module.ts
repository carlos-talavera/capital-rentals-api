import { Module } from '@nestjs/common';
import { AgencyModule } from '../agencies/agency.module';
import { AgentModule } from '../agents/agent.module';
import { PropertyAccessService } from './property-access.service';

@Module({
  imports: [AgencyModule, AgentModule],
  providers: [PropertyAccessService],
  exports: [PropertyAccessService],
})
export class PropertyAccessModule {}
