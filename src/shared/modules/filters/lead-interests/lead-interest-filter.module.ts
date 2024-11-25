import { Module } from '@nestjs/common';

import { LeadInterestFilterService } from './lead-interest-filter.service';

@Module({
  providers: [LeadInterestFilterService],
  exports: [LeadInterestFilterService],
})
export class LeadInterestFilterModule {}
