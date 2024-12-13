import { EntityModule } from '@/api/entities/entity.module';
import { LeadResolver } from '@/api/leads/lead.resolver';
import { LeadService } from '@/api/leads/lead.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [EntityModule],
  providers: [LeadService, LeadResolver],
  exports: [LeadService],
})
export class LeadModule {}
