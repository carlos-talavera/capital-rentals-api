import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';

@Injectable()
export class StateService {
  private filter: Prisma.StateWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(args: StatesArgs, { select }: StateSelect): Promise<State[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.state.findMany({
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

  addExtraFilters(filters: Prisma.StateWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.StateWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }
}
