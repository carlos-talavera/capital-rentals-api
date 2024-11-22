import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { EntitiesArgs, EntityArgs, EntityWhereInput } from './dto';
import { Entity, EntitySelect } from './models';

@Injectable()
export class EntityService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findOne(args: EntityArgs, { select }: EntitySelect): Promise<Entity> {
    return await this.prismaService.entity.findFirst({
      where: this.addSoftDeleteFilter(args.where),
      select,
    });
  }

  async findAll(
    args: EntitiesArgs,
    { select }: EntitySelect,
  ): Promise<Entity[]> {
    args.where = this.filterService.transformWhere(args.where);
    args.where = this.addSoftDeleteFilter(args.where);

    return this.prismaService.entity.findMany({ ...args, select });
  }

  private addSoftDeleteFilter(where: EntityWhereInput): EntityWhereInput {
    return {
      ...where,
      deletedAt: null,
      connections: {
        every: {
          deletedAt: null,
        },
      },
    };
  }
}
