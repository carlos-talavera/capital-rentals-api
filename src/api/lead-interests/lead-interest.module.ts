import { Module } from '@nestjs/common';
import { LeadModule } from '../leads/lead.module';
import { LeadInterestResolver } from './lead-interest.resolver';
import { LeadInterestService } from './lead-interest.service';

@Module({
  imports: [LeadModule],
  providers: [LeadInterestService, LeadInterestResolver],
})
export class LeadInterestModule {}
