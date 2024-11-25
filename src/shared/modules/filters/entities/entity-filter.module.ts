import { Module } from '@nestjs/common';

import { EntityFilterService } from './entity-filter.service';

@Module({
  providers: [EntityFilterService],
  exports: [EntityFilterService],
})
export class EntityFilterModule {}
