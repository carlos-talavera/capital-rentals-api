import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { CityQuery } from './city.query';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    { where, ...args }: CitiesArgs,
    { select }: CitySelect,
  ): Promise<City[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new CityQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.city.findMany(query.build());
  }
}
