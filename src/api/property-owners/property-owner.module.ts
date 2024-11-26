import { Module } from '@nestjs/common';
import { EntityFilterService } from 'src/shared/modules';
import { EntityService } from '../entities/entity.service';
import { PropertyOwnerResolver } from './property-owner.resolver';
import { PropertyOwnerService } from './property-owner.service';

// TODO: fix this by moving filter services to query classes
@Module({
  imports: [],
  providers: [
    PropertyOwnerService,
    PropertyOwnerResolver,
    EntityService,
    EntityFilterService,
  ],
})
export class PropertyOwnerModule {}
