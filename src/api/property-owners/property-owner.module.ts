import { Module } from '@nestjs/common';
import { EntityModule } from '../entities/entity.module';
import { PropertyOwnerResolver } from './property-owner.resolver';
import { PropertyOwnerService } from './property-owner.service';

@Module({
  imports: [EntityModule],
  providers: [PropertyOwnerService, PropertyOwnerResolver],
  exports: [PropertyOwnerService],
})
export class PropertyOwnerModule {}
