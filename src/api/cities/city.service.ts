import { Injectable } from '@nestjs/common';
import {
  CityFilterService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private cityFilterService: CityFilterService,
  ) {}

  async findAll(args: CitiesArgs, { select }: CitySelect): Promise<City[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.cityFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.city.findMany({ ...args, where: filter, select });
  }
}
