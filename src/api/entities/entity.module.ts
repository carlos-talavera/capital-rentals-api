import { Module } from '@nestjs/common';
import { EntityFilterModule } from 'src/shared/modules';
import { EntityResolver } from './entity.resolver';
import { EntityService } from './entity.service';

@Module({
  imports: [EntityFilterModule],
  providers: [EntityService, EntityResolver],
})
export class EntityModule {}
