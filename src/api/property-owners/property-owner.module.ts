import { EntityModule } from '@/api/entities/entity.module';
import { PropertyOwnerResolver } from '@/api/property-owners/property-owner.resolver';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [EntityModule],
  providers: [PropertyOwnerService, PropertyOwnerResolver],
  exports: [PropertyOwnerService],
})
export class PropertyOwnerModule {}
