import { LeadInterestResolver } from '@/api/lead-interests/lead-interest.resolver';
import { LeadInterestService } from '@/api/lead-interests/lead-interest.service';
import { LeadModule } from '@/api/leads/lead.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [LeadModule],
  providers: [LeadInterestService, LeadInterestResolver],
})
export class LeadInterestModule {}
