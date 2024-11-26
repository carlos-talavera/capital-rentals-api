import { Module } from '@nestjs/common';
import { EntityFilterService } from 'src/shared/modules';
import { EntityService } from '../entities/entity.service';
import { LeadResolver } from './lead.resolver';
import { LeadService } from './lead.service';

// TODO: fix this by moving filter services to query classes
@Module({
  imports: [],
  providers: [LeadService, LeadResolver, EntityService, EntityFilterService],
})
export class LeadModule {}
