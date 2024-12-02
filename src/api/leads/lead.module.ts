import { Module } from '@nestjs/common';
import { EntityModule } from '../entities/entity.module';
import { LeadResolver } from './lead.resolver';
import { LeadService } from './lead.service';

@Module({
  imports: [EntityModule],
  providers: [LeadService, LeadResolver],
  exports: [LeadService],
})
export class LeadModule {}
