import { LeadInterestResolver } from '@/api/lead-interests/lead-interest.resolver';
import { LeadInterestService } from '@/api/lead-interests/lead-interest.service';
import { LeadInterestValidator } from '@/api/lead-interests/lead-interest.validator';
import { LeadModule } from '@/api/leads/lead.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [LeadModule],
  providers: [LeadInterestService, LeadInterestResolver, LeadInterestValidator],
})
export class LeadInterestModule {}
