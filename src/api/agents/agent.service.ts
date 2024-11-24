import { ConflictException, Injectable } from '@nestjs/common';
import { EntityType, PrismaClient } from '@prisma/client';
import { UserWhereUniqueInput } from 'src/api/users/dto';
import { User, UserSelect } from 'src/api/users/models';
import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaService } from 'src/shared/modules';
import { AgentCreateInput, AgentUpdateInput } from './dto';

@Injectable()
export class AgentService {
  constructor(private prismaService: PrismaService) {}

  async create(data: AgentCreateInput, { select }: UserSelect): Promise<User> {
    return this.prismaService.$transaction(async (prisma) => {
      const { entity, email, ...userData } = data;

      await this.ensureAgentIsCreatable(prisma, email);

      const { uuid: realtorProfessionUuid } = await prisma.profession.findFirst(
        {
          where: { name: { equals: REALTOR_PROFESSION_NAME } },
          select: { uuid: true },
        },
      );

      const response = await prisma.user.create({
        data: {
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
        },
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
      const { entity, ...userData } = data;

      await this.ensureAgentIsUpdatable(where.uuid);

      const response = await prisma.user.update({
        where,
        data: {
          ...userData,
          entity: {
            update: {
              data: {
                ...entity,
              },
            },
          },
        },
        select,
      });

      return response;
    });
  }

  private async ensureAgentIsCreatable(
    prisma: Partial<PrismaClient>,
    email: string,
  ): Promise<void> {
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      throw new ConflictException('User already exists');
    }
  }

  private async ensureAgentIsUpdatable(agentUuid: string): Promise<void> {
    await this.prismaService.checkRecordExistence('user', agentUuid);
  }
}
