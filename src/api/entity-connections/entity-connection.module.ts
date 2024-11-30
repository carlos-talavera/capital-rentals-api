import { Module } from '@nestjs/common';
import { EntityConnectionResolver } from './entity-connection.resolver';
import { EntityConnectionService } from './entity-connection.service';

@Module({
  imports: [],
  providers: [EntityConnectionService, EntityConnectionResolver],
})
export class EntityConnectionModule {}
