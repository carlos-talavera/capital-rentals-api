import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { PropertyOwnerResolver } from './property-owner.resolver';
import { PropertyOwnerService } from './property-owner.service';

@Module({
  imports: [],
  providers: [PropertyOwnerService, PropertyOwnerResolver, EntityService],
  exports: [PropertyOwnerService],
})
export class PropertyOwnerModule {}
