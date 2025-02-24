import { AgencyModule } from '@/api/agencies/agency.module';
import { EntityConnectionResolver } from '@/api/entity-connections/entity-connection.resolver';
import { EntityConnectionService } from '@/api/entity-connections/entity-connection.service';
import { EntityConnectionValidator } from '@/api/entity-connections/entity-connection.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [AgencyModule],
  providers: [
    EntityConnectionService,
    EntityConnectionResolver,
    EntityConnectionValidator,
  ],
})
export class EntityConnectionModule {}
