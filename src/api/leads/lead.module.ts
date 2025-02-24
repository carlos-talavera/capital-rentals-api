import { EntityModule } from '@/api/entities/entity.module';
import { LeadResolver } from '@/api/leads/lead.resolver';
import { LeadService } from '@/api/leads/lead.service';
import { LeadValidator } from '@/api/leads/lead.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [EntityModule],
  providers: [LeadService, LeadResolver, LeadValidator],
  exports: [LeadService, LeadValidator],
})
export class LeadModule {}
