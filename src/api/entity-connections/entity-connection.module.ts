import { EntityConnectionResolver } from '@/api/entity-connections/entity-connection.resolver';
import { EntityConnectionService } from '@/api/entity-connections/entity-connection.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [EntityConnectionService, EntityConnectionResolver],
})
export class EntityConnectionModule {}
