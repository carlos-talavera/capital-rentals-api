import { LeadMatchResolver } from '@/api/lead-matches/lead-match.resolver';
import { LeadMatchService } from '@/api/lead-matches/lead-match.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [LeadMatchService, LeadMatchResolver],
  exports: [LeadMatchService],
})
export class LeadMatchModule {}
