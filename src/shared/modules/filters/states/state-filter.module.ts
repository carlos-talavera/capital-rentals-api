import { Module } from '@nestjs/common';

import { StateFilterService } from './state-filter.service';

@Module({
  providers: [StateFilterService],
  exports: [StateFilterService],
})
export class StateFilterModule {}
