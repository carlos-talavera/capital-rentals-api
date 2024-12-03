import { Injectable } from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { EntityConnectionArgs, EntityConnectionsArgs } from './dto';
import { EntityConnectionQuery } from './entity-connection.query';
import { EntityConnection, EntityConnectionSelect } from './models';

@Injectable()
export class EntityConnectionService {
  constructor(private prismaService: PrismaService) {}

  async findOne(
    { where }: EntityConnectionArgs,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    const query = new EntityConnectionQuery(select, where, user);
    query.filterByNonDeleted();

    return this.prismaService.entityConnection.findFirst(query.build());
  }

  async findAll(
    { where, ...args }: EntityConnectionsArgs,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection[]> {
    const query = new EntityConnectionQuery(select, where, user, args);
    query.filterByNonDeleted();

    return this.prismaService.entityConnection.findMany(query.build());
  }
}
