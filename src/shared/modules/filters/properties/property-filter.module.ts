import { Module } from '@nestjs/common';

import { PropertyFilterService } from './property-filter.service';

@Module({
  providers: [PropertyFilterService],
  exports: [PropertyFilterService],
})
export class PropertyFilterModule {}
