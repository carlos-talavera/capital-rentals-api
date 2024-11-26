import { ConflictException, Injectable } from '@nestjs/common';
import { EntityType, Prisma } from '@prisma/client';
import { EntityService } from 'src/api/entities/entity.service';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { User, UserSelect } from 'src/api/users/models';
import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
import { AgentCreateInput, AgentUpdateInput } from './dto';

@Injectable()
export class AgentService {
  constructor(
    private prismaService: PrismaService,
    private entityService: EntityService,
  ) {}

  async create(data: AgentCreateInput, { select }: UserSelect): Promise<User> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureAgentIsCreatable(prisma, data.email);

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
      await this.ensureAgentIsUpdatable(prisma, where.uuid);

      const updateData = await this.prepareUpdatePayload(data);

      const response = await prisma.user.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  private async ensureAgentIsCreatable(
    prisma: PrismaTransactionClient,
    email: string,
  ): Promise<void> {
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      throw new ConflictException('User already exists');
    }
  }

  private async ensureAgentIsUpdatable(
    prisma: PrismaTransactionClient,
    agentUuid: string,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'user', agentUuid);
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
