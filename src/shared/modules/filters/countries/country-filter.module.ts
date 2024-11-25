import { Module } from '@nestjs/common';

import { CountryFilterService } from './country-filter.service';

@Module({
  providers: [CountryFilterService],
  exports: [CountryFilterService],
})
export class CountryFilterModule {}
