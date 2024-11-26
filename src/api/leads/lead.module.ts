import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { LeadResolver } from './lead.resolver';
import { LeadService } from './lead.service';

@Module({
  imports: [],
  providers: [LeadService, LeadResolver, EntityService],
  exports: [LeadService],
})
export class LeadModule {}
