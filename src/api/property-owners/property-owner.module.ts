import { EntityModule } from '@/api/entities/entity.module';
import { PropertyOwnerResolver } from '@/api/property-owners/property-owner.resolver';
import { PropertyOwnerService } from '@/api/property-owners/property-owner.service';
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [EntityModule],
  providers: [
    PropertyOwnerService,
    PropertyOwnerResolver,
    PropertyOwnerValidator,
  ],
  exports: [PropertyOwnerService, PropertyOwnerValidator],
})
export class PropertyOwnerModule {}
