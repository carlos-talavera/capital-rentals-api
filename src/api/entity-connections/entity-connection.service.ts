import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/modules';
import { EntityConnectionArgs, EntityConnectionsArgs } from './dto';
import { EntityConnectionQuery } from './entity-connection.query';
import { EntityConnection, EntityConnectionSelect } from './models';

@Injectable()
export class EntityConnectionService {
  constructor(private prismaService: PrismaService) {}

  async findOne(
    args: EntityConnectionArgs,
    { select }: EntityConnectionSelect,
  ): Promise<EntityConnection> {
    const response = await this.prismaService.entityConnection.findUnique({
      ...args,
      select,
    });

    if (!response || response.deletedAt) {
      return null;
    }
  }

  async findAll(
    { where, ...args }: EntityConnectionsArgs,
    { select }: EntityConnectionSelect,
  ): Promise<EntityConnection[]> {
    const query = new EntityConnectionQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.entityConnection.findMany(query.build());
  }
}
