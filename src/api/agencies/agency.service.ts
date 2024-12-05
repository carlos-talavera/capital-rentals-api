import { Injectable } from '@nestjs/common';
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
import { Entity } from '../entities/models';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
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
    query.selectEntity(['uuid']);

    const response = await prisma.entityConnection.findMany(query.build());
    const connections = response.map((connection) => connection.entity);

    return connections;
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
