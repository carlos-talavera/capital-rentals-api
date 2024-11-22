import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(args: CitiesArgs, { select }: CitySelect): Promise<City[]> {
    args.where = this.filterService.transformWhere(args.where);
    args.where = {
      ...args.where,
      deletedAt: null,
    };

    return this.prismaService.city.findMany({ ...args, select });
  }
}
