import { Module } from '@nestjs/common';
import { CountryFilterModule } from 'src/shared/modules';
import { CountryResolver } from './country.resolver';
import { CountryService } from './country.service';

@Module({
  imports: [CountryFilterModule],
  providers: [CountryService, CountryResolver],
})
export class CountryModule {}
