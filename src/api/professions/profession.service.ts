import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterService, PrismaService } from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';

@Injectable()
export class ProfessionService {
  private filter: Prisma.ProfessionWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(
    args: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    args.where = this.filterService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.profession.findMany({
      ...args,
      where: filter,
      select,
    });
  }

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addExtraFilters(filters: Prisma.ProfessionWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.ProfessionWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }
}
