import { Injectable, NotFoundException } from '@nestjs/common';
import {
  ConnectionType,
  EntityType,
  InviteStatus,
  Prisma,
} from '@prisma/client';
import { EntityService } from 'src/api/entities/entity.service';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { User, UserSelect } from 'src/api/users/models';
import { AuthUser } from 'src/shared/auth/models';
import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { EntityInviteNestedOneWithoutConnectionsInput } from '../entities/dto';
import { EntityQuery } from '../entities/entity.query';
import { Entity } from '../entities/models';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
import {
  EntityConnection,
  EntityConnectionSelect,
} from '../entity-connections/models';
import { UserService } from '../users/user.service';
import { AgencyCreateInput, AgencyUpdateInput } from './dto';

@Injectable()
export class AgencyService {
  constructor(
    private prismaService: PrismaService,
    private userService: UserService,
    private entityService: EntityService,
  ) {}

  async create(data: AgencyCreateInput, { select }: UserSelect): Promise<User> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.userService.ensureUserIsCreatable(prisma, data.email);

      const createData = await this.prepareCreatePayload(prisma, data);

      const response = await prisma.user.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  async update(
    data: AgencyUpdateInput,
    where: UserWhereUniqueInput,
    { select }: UserSelect,
  ): Promise<User> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.userService.ensureUserIsUpdatable(prisma, where.uuid);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.user.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  async getAgents(
    prisma: PrismaTransactionClient,
    agencyUuid: string,
    user: AuthUser,
  ): Promise<Entity[]> {
    const query = new EntityConnectionQuery(
      [],
      {
        status: InviteStatus.ACCEPTED,
        type: ConnectionType.EMPLOYMENT,
      },
      user,
    );
    query
      .selectEntityOf(['uuid'])
      .filterByEntity(agencyUuid)
      .filterByEntityOfType(EntityType.AGENT);

    const connections = await prisma.entityConnection.findMany(query.build());

    return connections.map((connection) => connection.entityOf);
  }

  async inviteAgent(
    data: EntityInviteNestedOneWithoutConnectionsInput,
    { select }: EntityConnectionSelect,
    user: AuthUser,
  ): Promise<EntityConnection> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureAgentInviteIsCreatable(prisma, data, user);

      const response = await prisma.entityConnection.create({
        data: {
          type: ConnectionType.EMPLOYMENT,
          entity: {
            connect: {
              email: data.email,
            },
          },
          entityOf: {
            connect: {
              uuid: user.entity.uuid,
            },
          },
        },
        select,
      });

      return response;
    });
  }

  private async ensureAgentInviteIsCreatable(
    prisma: PrismaTransactionClient,
    data: EntityInviteNestedOneWithoutConnectionsInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new EntityQuery(['type'], { email: data.email }, user);
    query.filterByNonDeleted();

    const entity = await prisma.entity.findFirst(query.build());

    if (!entity) {
      throw new NotFoundException('User not found');
    }

    if (entity.type !== EntityType.AGENT) {
      throw new NotFoundException('User is not an agent');
    }
  }

  private async prepareCreatePayload(
    prisma: PrismaTransactionClient,
    data: AgencyCreateInput,
  ): Promise<Prisma.UserCreateInput> {
    const { entity, email, ...userData } = data;

    // TODO: use Agency created ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      entity.avatar,
      0,
    );

    const { uuid: realtorProfessionUuid } = await prisma.profession.findFirst({
      where: { name: { equals: REALTOR_PROFESSION_NAME } },
      select: { uuid: true },
    });

    const createData: Prisma.UserCreateInput = {
      ...userData,
      email,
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

    if (uploadedAvatarUrl) {
      createData.entity.create.avatar = uploadedAvatarUrl;
    }

    return createData;
  }

  private async prepareUpdatePayload(
    data: AgencyUpdateInput,
  ): Promise<Prisma.UserUpdateInput> {
    const updateData: Prisma.UserUpdateInput = {
      ...data,
      entity: {
        update: {
          data: {
            ...data.entity,
          },
        },
      },
    };

    // TODO: use Agency updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      data.entity.avatar,
      0,
    );

    if (uploadedAvatarUrl) {
      updateData.entity.update.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
