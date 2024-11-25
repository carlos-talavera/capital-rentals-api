import { Module } from '@nestjs/common';

import { ProfessionFilterService } from './profession-filter.service';

@Module({
  providers: [ProfessionFilterService],
  exports: [ProfessionFilterService],
})
export class ProfessionFilterModule {}
