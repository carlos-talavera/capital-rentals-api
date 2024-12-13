import { EntityResolver } from '@/api/entities/entity.resolver';
import { EntityService } from '@/api/entities/entity.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [EntityService, EntityResolver],
  exports: [EntityService],
})
export class EntityModule {}
