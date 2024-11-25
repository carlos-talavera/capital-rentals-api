import { Module } from '@nestjs/common';
import { CityFilterModule } from 'src/shared/modules';
import { CityResolver } from './city.resolver';
import { CityService } from './city.service';

@Module({
  imports: [CityFilterModule],
  providers: [CityService, CityResolver],
})
export class CityModule {}
