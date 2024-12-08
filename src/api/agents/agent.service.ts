import { ForbiddenException, Injectable } from '@nestjs/common';
import {
  ConnectionType,
  EntityType,
  InviteStatus,
  Prisma,
} from '@prisma/client';
import { EntityService } from 'src/api/entities/entity.service';
import { EntityConnectionQuery } from 'src/api/entity-connections/entity-connection.query';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { getRealtorProfessionUuid } from 'src/shared/utils';
import { AgencyWhereUniqueInput } from '../agencies/dto';
import { Agency } from '../agencies/models';
import { UserService } from '../users/user.service';
import {
  AgentCreateInput,
  AgentUpdateInput,
  AgentWhereUniqueInput,
} from './dto';
import { Agent, AgentSelect } from './models';

@Injectable()
export class AgentService {
  constructor(
    private prismaService: PrismaService,
    private userService: UserService,
    private entityService: EntityService,
  ) {}

  async create(
    data: AgentCreateInput,
    { select }: AgentSelect,
  ): Promise<Agent> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.userService.ensureUserIsCreatable(prisma, data);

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
    where: AgentWhereUniqueInput,
    { select }: AgentSelect,
    user: AuthUser,
  ): Promise<Agent> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.userService.ensureUserIsUpdatable(prisma, where, user);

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
  ): Promise<Agency> {
    const query = new EntityConnectionQuery(
      [],
      {
        status: InviteStatus.ACCEPTED,
        type: ConnectionType.EMPLOYMENT,
      },
      user,
    );
    query.selectEntityOf(['uuid']);

    const connection = await prisma.entityConnection.findFirst(query.build());

    return connection.entityOf;
  }

  async validateIsPartOfAgency(
    prisma: PrismaTransactionClient,
    whereAgency: AgencyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const agency = await this.getAgency(prisma, user);

    if (!agency || agency.uuid !== whereAgency.uuid) {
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

    const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

    const createData: Prisma.UserCreateInput = {
      ...userData,
      email,
      isVerified: true, // TODO: change this when we have a verification process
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
