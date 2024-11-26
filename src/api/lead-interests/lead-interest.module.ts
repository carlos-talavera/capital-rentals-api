import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { LeadService } from '../leads/lead.service';
import { LeadInterestResolver } from './lead-interest.resolver';
import { LeadInterestService } from './lead-interest.service';

@Module({
  imports: [],
  providers: [
    LeadInterestService,
    LeadInterestResolver,
    LeadService,
    EntityService,
  ],
})
export class LeadInterestModule {}
