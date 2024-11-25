import { Module } from '@nestjs/common';
import { LeadInterestFilterModule } from 'src/shared/modules';
import { LeadInterestResolver } from './lead-interest.resolver';
import { LeadInterestService } from './lead-interest.service';

@Module({
  imports: [LeadInterestFilterModule],
  providers: [LeadInterestService, LeadInterestResolver],
})
export class LeadInterestModule {}
