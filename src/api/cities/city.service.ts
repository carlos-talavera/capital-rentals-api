import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/modules';
import { CityQuery } from './city.query';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  constructor(private prismaService: PrismaService) {}

  async findAll(
    { where, ...args }: CitiesArgs,
    { select }: CitySelect,
  ): Promise<City[]> {
    const query = new CityQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.city.findMany(query.build());
  }
}
