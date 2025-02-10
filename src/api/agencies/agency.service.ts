import {
  AgencyCreateInput,
  AgencyUpdateInput,
  AgencyWhereUniqueInput,
} from '@/api/agencies/dto';
import { Agency, AgencySelect } from '@/api/agencies/models';
import { AgentCreateInput, AgentWhereUniqueInput } from '@/api/agents/dto';
import { EntityCreateInput } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import { UserService } from '@/api/users/user.service';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  convertSelectToFields,
  getRealtorProfessionUuid,
} from '@/shared/utils';
import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  ConnectionType,
  EntityType,
  InviteStatus,
  Prisma,
} from '@prisma/client';
import { GraphQLError } from 'graphql';

@Injectable()
export class AgencyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly userService: UserService,
    private readonly entityService: EntityService,
  ) {}

  public async create(
    data: AgencyCreateInput,
    { select }: AgencySelect,
  ): Promise<Agency> {
    return this.prismaService.$transaction(async (prisma) => {
      const { agencyEntity: agencyEntityData, ...ownerAgentData } = data;
      const ownerAgent = await this.createOwnerAgent(prisma, ownerAgentData);

      const agencyEntity = await this.createAgencyEntity(
        prisma,
        agencyEntityData,
      );

      await this.createEmploymentConnection(prisma, ownerAgent, agencyEntity);

      return prisma.entity.findUnique({
        where: { uuid: agencyEntity.uuid },
        select,
      });
    });
  }

  public async update(
    data: AgencyUpdateInput,
    where: AgencyWhereUniqueInput,
    { select }: AgencySelect,
    user: AuthUser,
  ): Promise<Agency> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureAgencyIsUpdatable(prisma, where, user);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.entity.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async getOwner(
    select: EntitySelect | (keyof Entity)[],
    user: AuthUser,
    prisma?: PrismaTransactionClient,
  ): Promise<Entity> {
    // TODO: check if the user belongs to the agency
    const client = prisma ?? this.prismaService;

    const query = new EntityConnectionQuery([], {}, user);

    const selectFields = Array.isArray(select)
      ? select
      : convertSelectToFields(select.select);

    query
      .selectEntity(selectFields)
      .filterByActive()
      .filterByEmployment()
      .sortByOldest();

    const connection = await client.entityConnection.findFirst(query.build());

    return connection?.entity;
  }

  private async createOwnerAgent(
    prisma: PrismaTransactionClient,
    data: AgentCreateInput,
  ): Promise<AgentWhereUniqueInput> {
    await this.userService.ensureUserIsCreatable(prisma, data);

    const createData = await this.prepareOwnerAgentCreatePayload(prisma, data);

    const ownerAgent = await prisma.user.create({
      data: createData,
      select: {
        entity: {
          select: {
            uuid: true,
          },
        },
      },
    });

    return {
      uuid: ownerAgent.entity.uuid,
    };
  }

  private async prepareOwnerAgentCreatePayload(
    prisma: PrismaTransactionClient,
    data: AgentCreateInput,
  ): Promise<Prisma.UserCreateInput> {
    const { entity, email, ...userData } = data;

    // TODO: use Agency created ID to generate the key prefix
    const ownerAgentAvatarUrl = await this.entityService.uploadAvatar(
      entity.avatar,
      0,
    );

    const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

    const createData: Prisma.UserCreateInput = {
      ...userData,
      email,
      isVerified: true, // TODO: change this when we have a verification process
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
        },
      },
    };

    if (ownerAgentAvatarUrl) {
      createData.entity.create.avatar = ownerAgentAvatarUrl;
    }

    return createData;
  }

  private async createAgencyEntity(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<AgencyWhereUniqueInput> {
    await this.ensureAgencyIsCreatable(prisma, data);

    const agencyEntityData = await this.prepareAgencyCreatePayload(
      prisma,
      data,
    );

    const agencyEntity = await prisma.entity.create({
      data: agencyEntityData,
    });

    return {
      uuid: agencyEntity.uuid,
    };
  }

  private async ensureAgencyIsCreatable(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<void> {
    const query = new EntityQuery(['uuid'], { deletedAt: null }, null, {
      bypassDefaultFilters: true,
    });
    query.filterByUniqueForCreation(data);

    const agencyExists = await prisma.entity.findFirst(query.build());

    if (agencyExists) {
      throw new GraphQLError(Errors.AGENCY_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.AGENCY_ALREADY_EXISTS.code,
        },
      });
    }
  }

  private async prepareAgencyCreatePayload(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<Prisma.EntityCreateInput> {
    const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

    return {
      ...data,
      type: EntityType.AGENCY,
      address: {
        create: data.address,
      },
      profession: {
        connect: {
          uuid: realtorProfessionUuid,
        },
      },
    };
  }

  private async createEmploymentConnection(
    prisma: PrismaTransactionClient,
    ownerAgentWhere: AgentWhereUniqueInput,
    agencyWhere: AgencyWhereUniqueInput,
  ): Promise<void> {
    const connectionData: Prisma.EntityConnectionCreateInput = {
      entity: { connect: { uuid: ownerAgentWhere.uuid } },
      entityOf: { connect: { uuid: agencyWhere.uuid } },
      type: ConnectionType.EMPLOYMENT,
      status: InviteStatus.ACCEPTED,
    };

    await prisma.entityConnection.create({
      data: connectionData,
    });
  }

  private async ensureAgencyIsUpdatable(
    prisma: PrismaTransactionClient,
    where: AgencyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', where.uuid);

    const owner = await this.getOwner({}, user, prisma);

    if (!owner) {
      throw new ForbiddenException('You are not the owner of the agency');
    }
  }

  private async prepareUpdatePayload(
    data: AgencyUpdateInput,
  ): Promise<Prisma.EntityUpdateInput> {
    const updateData: Prisma.EntityUpdateInput = {
      ...data,
      address: {
        update: data.address,
      },
    };

    // TODO: use Agency updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      data.avatar,
      0,
    );

    if (uploadedAvatarUrl) {
      updateData.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
