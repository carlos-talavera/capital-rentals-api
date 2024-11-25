import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { EntitiesArgs, EntityArgs } from './dto';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  private filter: Prisma.EntityWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findOne(args: EntityArgs, { select }: EntitySelect): Promise<Entity> {
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addNonDeletedConnectionsFilter()
      .buildFilter();

    return await this.prismaService.entity.findFirst({
      where: filter,
      select,
    });
  }

  async findAll(
    args: EntitiesArgs,
    { select }: EntitySelect,
  ): Promise<Entity[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addNonDeletedConnectionsFilter()
      .buildFilter();

    return this.prismaService.entity.findMany({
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

  addNonDeletedConnectionsFilter(): this {
    this.filter = {
      ...this.filter,
      connections: {
        every: {
          deletedAt: null,
        },
      },
    };

    return this;
  }

  addExtraFilters(filters: Prisma.EntityWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.EntityWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }
}
