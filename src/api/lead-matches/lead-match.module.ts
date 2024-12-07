import { Module } from '@nestjs/common';
import { LeadMatchResolver } from './lead-match.resolver';
import { LeadMatchService } from './lead-match.service';

@Module({
  imports: [],
  providers: [LeadMatchService, LeadMatchResolver],
  exports: [LeadMatchService],
})
export class LeadMatchModule {}
