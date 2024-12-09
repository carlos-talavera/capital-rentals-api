import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  ConnectionType,
  EntityType,
  InviteStatus,
  Prisma,
} from '@prisma/client';
import { EntityService } from 'src/api/entities/entity.service';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import {
  checkRecordExistence,
  getRealtorProfessionUuid,
} from 'src/shared/utils';
import { AgentWhereUniqueInput } from '../agents/dto';
import { Agent, AgentSelect } from '../agents/models';
import { EntityArgs, EntityCreateInput } from '../entities/dto';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
import { UserService } from '../users/user.service';
import {
  AgencyCreateInput,
  AgencyUpdateInput,
  AgencyWhereUniqueInput,
} from './dto';
import { Agency, AgencySelect } from './models';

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
      const ownerAgent = await this.createOwnerAgent(prisma, data);

      const agencyEntity = await this.createAgencyEntity(
        prisma,
        data.agencyEntity,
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

  public async getOwnerAgent(
    { where }: EntityArgs,
    { select }: AgentSelect,
    user: AuthUser,
    prisma?: PrismaTransactionClient,
  ): Promise<Agent> {
    const client = prisma || this.prismaService;

    const query = new EntityConnectionQuery(
      select,
      {
        agency: { connect: { uuid: where.uuid } },
      },
      user,
    );
    query.filterByActive().filterByEmployment().sortByOldest();

    const connection = await client.entityConnection.findFirst(query.build());

    return connection?.entity;
  }

  private async createOwnerAgent(
    prisma: PrismaTransactionClient,
    data: AgencyCreateInput,
  ): Promise<AgentWhereUniqueInput> {
    await this.userService.ensureUserIsCreatable(prisma, data);

    const createData = await this.prepareOwnerAgentCreatePayload(prisma, data);

    const ownerAgent = await prisma.user.create({
      data: createData,
    });

    return {
      uuid: ownerAgent.uuid,
    };
  }

  private async prepareOwnerAgentCreatePayload(
    prisma: PrismaTransactionClient,
    data: AgencyCreateInput,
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
          type: EntityType.AGENCY,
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

  private async prepareAgencyCreatePayload(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<Prisma.EntityCreateInput> {
    const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

    return {
      ...data,
      type: EntityType.AGENCY,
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

    const ownerAgent = await this.getOwnerAgent(
      { where: { uuid: where.uuid } },
      {},
      user,
      prisma,
    );

    if (!ownerAgent) {
      throw new ForbiddenException('You are not the owner of the agency');
    }
  }

  private async prepareUpdatePayload(
    data: AgencyUpdateInput,
  ): Promise<Prisma.EntityUpdateInput> {
    // TODO: use Agency updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      data.avatar,
      0,
    );

    if (uploadedAvatarUrl) {
      data.avatar = uploadedAvatarUrl;
    }

    return data;
  }
}
