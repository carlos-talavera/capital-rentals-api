import { Module } from '@nestjs/common';
import { PropertyOwnerResolver } from './property-owner.resolver';
import { PropertyOwnerService } from './property-owner.service';

@Module({
  imports: [],
  providers: [PropertyOwnerService, PropertyOwnerResolver],
})
export class PropertyOwnerModule {}
