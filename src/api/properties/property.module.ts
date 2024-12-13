import { AgentModule } from '@/api/agents/agent.module';
import { PropertyResolver } from '@/api/properties/property.resolver';
import { PropertyService } from '@/api/properties/property.service';
import { PropertyAccessModule } from '@/api/property-accesses/property-access.module';
import { PropertyMediaModule } from '@/api/property-media/property-media.module';
import { PropertyOwnerModule } from '@/api/property-owners/property-owner.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    AgentModule,
    PropertyAccessModule,
    PropertyOwnerModule,
    PropertyMediaModule,
  ],
  providers: [PropertyService, PropertyResolver],
})
export class PropertyModule {}
