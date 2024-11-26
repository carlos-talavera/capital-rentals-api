import { Module } from '@nestjs/common';
import { CountryResolver } from './country.resolver';
import { CountryService } from './country.service';

@Module({
  imports: [],
  providers: [CountryService, CountryResolver],
})
export class CountryModule {}
