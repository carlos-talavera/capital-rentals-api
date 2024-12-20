import { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { Agency, AgencySelect } from '@/api/agencies/models';
import {
  AgentArgs,
  AgentCreateInput,
  AgentUpdateInput,
  AgentWhereUniqueInput,
} from '@/api/agents/dto';
import { Agent, AgentSelect } from '@/api/agents/models';
import { EntityService } from '@/api/entities/entity.service';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import { UserQuery } from '@/api/users/user.query';
import { UserService } from '@/api/users/user.service';
import { Workspace, WorkspaceSelect } from '@/api/workspaces/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  convertSelectToFields,
  getRealtorProfessionUuid,
} from '@/shared/utils';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, Prisma } from '@prisma/client';

@Injectable()
export class AgentService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly userService: UserService,
    private readonly entityService: EntityService,
  ) {}

  public async findOne(
    { where }: AgentArgs,
    { select }: AgentSelect,
    user: AuthUser,
  ): Promise<Agent> {
    const query = new UserQuery(select, where, user);

    return this.prismaService.user.findFirst(query.build());
  }

  public async create(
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

  public async update(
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

  public async getWorkspaces(
    { select }: WorkspaceSelect,
    user: AuthUser,
  ): Promise<Workspace[]> {
    return this.prismaService.$transaction(async (prisma) => {
      const agency = await this.getAgency({ select }, user, prisma);

      const query = new UserQuery([], { uuid: user.uuid }, user);
      const selectFields = convertSelectToFields(select);
      query.selectEntity(selectFields);

      const agent = await prisma.user.findFirst(query.build());

      const workspaces = [] as Workspace[];

      if (Boolean(agency)) {
        workspaces.push({
          uuid: agency.uuid,
          firstName: agency.firstName,
          lastName: agency.lastName,
          avatar: agency.avatar,
          type: EntityType.AGENCY,
        });
      } else {
        // TODO: when an agent can have both workspaces, remove the else and leave both
        workspaces.push({
          uuid: agent.entity.uuid,
          firstName: agent.entity.firstName,
          lastName: agent.entity.lastName,
          avatar: agent.entity.avatar,
          type: EntityType.AGENT,
        });
      }

      return workspaces;
    });
  }

  public async getAgency(
    select: AgencySelect | (keyof Agency)[],
    user: AuthUser,
    prisma?: PrismaTransactionClient,
  ): Promise<Agency> {
    const client = prisma ?? this.prismaService;
    const query = new EntityConnectionQuery([], {}, user);

    const selectFields = Array.isArray(select)
      ? select
      : convertSelectToFields(select.select);

    query.selectEntityOf(selectFields).filterByActive().filterByEmployment();

    const connection = await client.entityConnection.findFirst(query.build());

    return connection?.entityOf;
  }

  public async validateIsPartOfAgency(
    prisma: PrismaTransactionClient,
    agencyWhere: AgencyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const agency = await this.getAgency(['uuid'], user, prisma);

    if (!agency || agency.uuid !== agencyWhere.uuid) {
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
