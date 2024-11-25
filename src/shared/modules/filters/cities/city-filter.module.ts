import { Module } from '@nestjs/common';

import { CityFilterService } from './city-filter.service';

@Module({
  providers: [CityFilterService],
  exports: [CityFilterService],
})
export class CityFilterModule {}
