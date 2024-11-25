import { Injectable } from '@nestjs/common';
import {
  EntityFilterService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
import { EntitiesArgs, EntityArgs } from './dto';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private entityFilterService: EntityFilterService,
  ) {}

  async findOne(args: EntityArgs, { select }: EntitySelect): Promise<Entity> {
    const filter = this.entityFilterService
      .addExtraFilters(args.where)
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
    const filter = this.entityFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .addNonDeletedConnectionsFilter()
      .buildFilter();

    return this.prismaService.entity.findMany({
      ...args,
      where: filter,
      select,
    });
  }
}
