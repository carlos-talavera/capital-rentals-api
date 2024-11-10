import { Module } from '@nestjs/common';
import { LeadInterestResolver } from './lead-interest.resolver';
import { LeadInterestService } from './lead-interest.service';

@Module({
  imports: [],
  providers: [LeadInterestService, LeadInterestResolver],
})
export class LeadInterestModule {}
