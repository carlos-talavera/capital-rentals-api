import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  private filter: Prisma.CityWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(args: CitiesArgs, { select }: CitySelect): Promise<City[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.city.findMany({ ...args, where: filter, select });
  }

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addExtraFilters(filters: Prisma.CityWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.CityWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }
}
