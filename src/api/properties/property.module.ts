import { Module } from '@nestjs/common';
import { AgentModule } from '../agents/agent.module';
import { PropertyAccessModule } from '../property-accesses/property-access.module';
import { PropertyMediaModule } from '../property-media/property-media.module';
import { PropertyOwnerModule } from '../property-owners/property-owner.module';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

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
