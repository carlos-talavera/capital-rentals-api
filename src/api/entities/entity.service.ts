import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { EntitiesArgs, EntityArgs } from './dto';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findOne(args: EntityArgs, { select }: EntitySelect): Promise<Entity> {
    return this.prismaService.entity.findUnique({ ...args, select });
  }

  async findAll(
    args: EntitiesArgs,
    { select }: EntitySelect,
  ): Promise<Entity[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.entity.findMany({ ...args, select });
  }
}
