import { Module } from '@nestjs/common';
import { CityResolver } from './city.resolver';
import { CityService } from './city.service';

@Module({
  imports: [],
  providers: [CityService, CityResolver],
})
export class CityModule {}
