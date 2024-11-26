import { Module } from '@nestjs/common';
import { EntityResolver } from './entity.resolver';
import { EntityService } from './entity.service';

@Module({
  imports: [],
  providers: [EntityService, EntityResolver],
  exports: [EntityService],
})
export class EntityModule {}
