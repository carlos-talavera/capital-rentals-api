import { EntityQuery } from '@/api/entities/entity.query';
import {
  EntityConnectionArgs,
  EntityConnectionCreateForEmploymentInput,
  EntityConnectionCreateForPartnershipInput,
  EntityConnectionsArgs,
} from '@/api/entity-connections/dto';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import {
  EntityConnection,
  EntityConnectionSelect,
} from '@/api/entity-connections/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence, getRealtorProfessionUuid } from '@/shared/utils';
import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConnectionType, EntityType } from '@prisma/client';

@Injectable()
export class EntityConnectionService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findOne(
    { where }: EntityConnectionArgs,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    const query = new EntityConnectionQuery(select, where, user);

    return this.prismaService.entityConnection.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: EntityConnectionsArgs,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection[]> {
    const query = new EntityConnectionQuery(select, where, user, args);

    return this.prismaService.entityConnection.findMany(query.build());
  }

  public async createEmployment(
    data: EntityConnectionCreateForEmploymentInput,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureEmploymentConnectionIsCreatable(data, user);

      const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

      const { entity, ...userData } = data.entity.create;

      const response = await prisma.entityConnection.create({
        data: {
          type: ConnectionType.EMPLOYMENT,
          entity: {
            create: {
              ...entity,
              type: EntityType.AGENT,
              profession: {
                connect: {
                  uuid: realtorProfessionUuid,
                },
              },
              user: {
                create: {
                  ...userData,
                  isVerified: true, // TODO: change this when we have a verification process
                },
              },
            },
          },
          entityOf: {
            connect: {
              uuid: data.agency.connect.uuid,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  public async createPartnership(
    data: EntityConnectionCreateForPartnershipInput,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensurePartnershipConnectionIsCreatable(prisma, data, user);

      const response = await prisma.entityConnection.create({
        data: {
          type: ConnectionType.PARTNERSHIP,
          entity: {
            connect: {
              uuid: data.entity.connect.uuid,
            },
          },
          entityOf: {
            connect: {
              uuid: data.agency ? data.agency.connect.uuid : user.entity.uuid,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  public async ensureEmploymentConnectionIsCreatable(
    data: EntityConnectionCreateForEmploymentInput,
    user: AuthUser,
  ): Promise<void> {
    if (user.entity.type !== EntityType.AGENCY) {
      throw new ForbiddenException('You are not an agency');
    }

    if (data.entity.connect) {
      throw new ForbiddenException('Cannot connect to an agent');
    }
  }

  public async ensurePartnershipConnectionIsCreatable(
    prisma: PrismaTransactionClient,
    data: EntityConnectionCreateForPartnershipInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', data.entity.connect.uuid);

    const query = new EntityQuery(
      ['type'],
      { uuid: data.entity.connect.uuid, deletedAt: null },
      user,
      { bypassDefaultFilters: true },
    );

    const entity = await prisma.entity.findFirst(query.build());

    if (entity.type !== EntityType.AGENT) {
      throw new NotFoundException('Agent not found');
    }
  }
}
