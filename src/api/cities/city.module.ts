import { CityResolver } from '@/api/cities/city.resolver';
import { CityService } from '@/api/cities/city.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [CityService, CityResolver],
})
export class CityModule {}
