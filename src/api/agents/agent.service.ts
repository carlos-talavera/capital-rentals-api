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
import { UserCreateMutation, UserUpdateMutation } from '@/api/users/mutations';
import { UserQuery } from '@/api/users/user.query';
import { UserValidator } from '@/api/users/user.validator';
import { Workspace, WorkspaceSelect } from '@/api/workspaces/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  convertSelectToFields,
  getRealtorProfessionUuid,
} from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { EntityType } from '@prisma/client';

@Injectable()
export class AgentService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly userValidator: UserValidator,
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
      await this.userValidator.ensureIsCreatable(prisma, data);

      const {
        entity: { avatar, ...entity },
        ...createData
      } = data;

      const realtorProfessionUuid = await getRealtorProfessionUuid(prisma);

      const preCreateMutation = new UserCreateMutation(prisma, {
        ...createData,
        profession: {
          connect: {
            uuid: realtorProfessionUuid,
          },
        },
      });

      preCreateMutation.setEntity(entity);

      const responseBeforeAvatarUpload = await prisma.user.create({
        ...preCreateMutation.build(),
        select: {
          uuid: true,
          entity: {
            select: {
              id: true,
            },
          },
        },
      });

      const uploadedAvatarUrl = await this.entityService.uploadAvatar(
        avatar,
        responseBeforeAvatarUpload.entity.id,
      );

      const postCreateMutation = new UserUpdateMutation(prisma, {}, select);

      postCreateMutation.setEntityAvatar(uploadedAvatarUrl);

      const responseAfterAvatarUpload = await prisma.user.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeAvatarUpload.uuid },
      });

      return responseAfterAvatarUpload;
    });
  }

  public async update(
    data: AgentUpdateInput,
    where: AgentWhereUniqueInput,
    { select }: AgentSelect,
    user: AuthUser,
  ): Promise<Agent> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.userValidator.ensureIsUpdatable(prisma, where, user, data);

      const {
        entity: { avatar, ...entity },
        ...updateData
      } = data;

      const preUpdateMutation = new UserUpdateMutation(prisma, updateData);

      preUpdateMutation.setEntity(entity);

      const responseBeforeAvatarUpload = await prisma.user.update({
        ...preUpdateMutation.build(),
        where,
        select: {
          uuid: true,
          entity: {
            select: {
              id: true,
            },
          },
        },
      });

      const uploadedAvatarUrl = await this.entityService.uploadAvatar(
        avatar,
        responseBeforeAvatarUpload.entity.id,
      );

      const postUpdateMutation = new UserUpdateMutation(prisma, {}, select);

      postUpdateMutation.setEntityAvatar(uploadedAvatarUrl);

      const responseAfterAvatarUpload = await prisma.user.update({
        ...postUpdateMutation.build(),
        where: { uuid: responseBeforeAvatarUpload.uuid },
      });

      return responseAfterAvatarUpload;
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
}
