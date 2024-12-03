import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  ConnectionType,
  EntityType,
  InviteStatus,
  Prisma,
} from '@prisma/client';
import { EntityService } from 'src/api/entities/entity.service';
import { EntityConnectionQuery } from 'src/api/entity-connections/entity-connection.query';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { User, UserSelect } from 'src/api/users/models';
import { AuthUser } from 'src/shared/auth/models';
import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { Entity } from '../entities/models';
import { UserService } from '../users/user.service';
import { AgentCreateInput, AgentUpdateInput } from './dto';

@Injectable()
export class AgentService {
  constructor(
    private prismaService: PrismaService,
    private userService: UserService,
    private entityService: EntityService,
  ) {}

  async create(data: AgentCreateInput, { select }: UserSelect): Promise<User> {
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
    data: AgentUpdateInput,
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

  async getAgency(
    prisma: PrismaTransactionClient,
    user: AuthUser,
  ): Promise<Entity> {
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
      .filterByEntity(user.entity.uuid)
      .filterByEntityType(EntityType.AGENT);

    const connection = await prisma.entityConnection.findFirst(query.build());

    return connection.entityOf;
  }

  async validateIsPartOfAgency(
    prisma: PrismaTransactionClient,
    agencyUuid: string,
    user: AuthUser,
  ): Promise<void> {
    const agency = await this.getAgency(prisma, user);

    if (!agency || agency.uuid !== agencyUuid) {
      throw new ForbiddenException('You are not part of the agency');
    }
  }

  private async prepareCreatePayload(
    prisma: PrismaTransactionClient,
    data: AgentCreateInput,
  ): Promise<Prisma.UserCreateInput> {
    const { entity, email, ...userData } = data;

    // TODO: use agent created ID to generate the key prefix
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
          type: EntityType.AGENT,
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
    data: AgentUpdateInput,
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

    // TODO: use agent updated ID to generate the key prefix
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
