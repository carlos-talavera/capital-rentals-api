import { ConflictException, Injectable } from '@nestjs/common';
import { EntityType } from '@prisma/client';
import { User, UserSelect } from 'src/api/users/models';
import { REALTOR_PROFESSION_NAME } from 'src/shared/constants';
import { PrismaService } from 'src/shared/modules';
import { AgentCreateInput } from './dto';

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
}
