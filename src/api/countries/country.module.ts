import { CountryResolver } from '@/api/countries/country.resolver';
import { CountryService } from '@/api/countries/country.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [CountryService, CountryResolver],
})
export class CountryModule {}
