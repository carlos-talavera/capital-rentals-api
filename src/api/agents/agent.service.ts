import {
  ConflictException,
  GoneException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { EntityType } from '@prisma/client';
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
      const { entity, ...userData } = data;

      const userExists = await prisma.user.findFirst({
        where: { email: userData.email },
      });

      if (userExists) {
        throw new ConflictException('User already exists');
      }

      const { uuid: realtorProfessionUuid } = await prisma.profession.findFirst(
        {
          where: { name: { equals: REALTOR_PROFESSION_NAME } },
          select: { uuid: true },
        },
      );

      const response = await prisma.user.create({
        data: {
          ...userData,
          contacts: {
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

      const user = await prisma.user.findUnique({
        where,
        select: { id: true, deletedAt: true },
      });

      if (!user) {
        throw new NotFoundException('User not found');
      }

      if (user.deletedAt) {
        throw new GoneException('User has been deleted and cannot be updated');
      }

      const userEntity = await prisma.entity.findFirst({
        where: {
          id: user.id,
          type: EntityType.AGENT,
        },
        select: { uuid: true },
      });

      const response = await prisma.user.update({
        where,
        data: {
          ...userData,
          contacts: {
            update: {
              where: {
                uuid: userEntity.uuid,
              },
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
}
