import { Module } from '@nestjs/common';
import { PropertyAccessModule } from '../property-accesses/property-access.module';
import { PropertyOwnerModule } from '../property-owners/property-owner.module';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [PropertyAccessModule, PropertyOwnerModule],
  providers: [PropertyService, PropertyResolver],
})
export class PropertyModule {}
