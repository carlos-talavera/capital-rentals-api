import { AgencyService } from '@/api/agencies/agency.service';
import {
  EntityConnectionArgs,
  EntityConnectionCreateForEmploymentInput,
  EntityConnectionCreateForPartnershipInput,
  EntityConnectionsArgs,
  EntityConnectionWhereInput,
  ProcessedConnectionsArgs,
  ProcessedConnectionWhereInput,
} from '@/api/entity-connections/dto';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import { EntityConnectionValidator } from '@/api/entity-connections/entity-connection.validator';
import {
  EntityConnection,
  EntityConnectionSelect,
  ProcessedConnection,
  ProcessedConnectionSelect,
} from '@/api/entity-connections/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import {
  convertSelectToFields,
  getCreatorUuid,
  getRealtorProfessionUuid,
} from '@/shared/utils';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { ConnectionType, EntityType } from '@prisma/client';

@Injectable()
export class EntityConnectionService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly agencyService: AgencyService,
    private readonly entityConnectionValidator: EntityConnectionValidator,
  ) {}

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

  public async getProcessedConnections(
    { where, ...args }: ProcessedConnectionsArgs,
    { select }: ProcessedConnectionSelect,
    user: AuthUser,
  ): Promise<ProcessedConnection[]> {
    const transformedWhere = this.transformEntityConditions(where);

    const query = new EntityConnectionQuery(
      select,
      transformedWhere,
      user,
      args,
    );

    query
      .selectEntity(convertSelectToFields(select.entity?.select))
      .selectEntityOf(convertSelectToFields(select.entity?.select))
      .filterByActive();

    const result = await this.prismaService.entityConnection.findMany(
      query.build(),
    );

    return result.map((connection) => {
      const connectionEntity =
        connection.entity.uuid === user.entity.uuid
          ? connection.entityOf
          : connection.entity;

      return {
        ...connection,
        entity: connectionEntity,
      };
    });
  }

  public async createEmployment(
    data: EntityConnectionCreateForEmploymentInput,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.entityConnectionValidator.ensureEmploymentIsCreatable(data);

      const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

      if (!user.agency) {
        throw new ForbiddenException(
          'You are not allowed to create an employment connection',
        );
      }

      const agencyOwner = await this.agencyService.getOwner(
        ['uuid'],
        user,
        prisma,
      );

      if (agencyOwner.uuid !== user.uuid) {
        throw new ForbiddenException(
          'You are not allowed to create an employment connection',
        );
      }

      // TODO: adjust when connecting with an agent is possible
      const { entity, ...userData } = data.entity.create;

      const response = await prisma.entityConnection.create({
        data: {
          type: ConnectionType.EMPLOYMENT,
          entity: {
            create: {
              ...entity,
              type: EntityType.AGENT,
              address: {
                create: entity.address,
              },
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
              uuid: user.agency.uuid,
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
      await this.entityConnectionValidator.ensurePartnershipIsCreatable(
        prisma,
        data,
        user,
      );

      const creatorUuid = getCreatorUuid(user);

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
              uuid: creatorUuid,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  private transformEntityConditions(
    where: ProcessedConnectionWhereInput,
  ): EntityConnectionWhereInput {
    if (!where || typeof where !== 'object') {
      return where;
    }

    const transformedConditions = [];

    if (where.AND) {
      const andConditions = where.AND.map((condition: any) =>
        this.transformEntityConditions(condition),
      );
      return { AND: andConditions };
    }

    if (where.OR) {
      const orConditions = where.OR.map((condition: any) =>
        this.transformEntityConditions(condition),
      );
      return { OR: orConditions };
    }

    const entityCondition = where.entity;

    if (entityCondition) {
      transformedConditions.push({ entity: entityCondition });
      transformedConditions.push({ entityOf: entityCondition });
    }

    Object.entries(where).forEach(([key, value]) => {
      if (key !== 'entity' && key !== 'entityOf') {
        const transformed = this.transformEntityConditions(value);
        if (transformed) {
          transformedConditions.push({ [key]: transformed });
        }
      }
    });

    if (transformedConditions.length > 0) {
      return { OR: transformedConditions };
    }

    return where;
  }
}
