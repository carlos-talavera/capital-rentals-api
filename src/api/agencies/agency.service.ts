import { AgencyValidator } from '@/api/agencies/agency.validator';
import {
  AgencyCreateInput,
  AgencyUpdateInput,
  AgencyWhereUniqueInput,
} from '@/api/agencies/dto';
import { Agency, AgencySelect } from '@/api/agencies/models';
import { AgentCreateInput, AgentWhereUniqueInput } from '@/api/agents/dto';
import { EntityCreateInput } from '@/api/entities/dto';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import {
  EntityCreateMutation,
  EntityUpdateMutation,
} from '@/api/entities/mutations';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import { UserCreateMutation, UserUpdateMutation } from '@/api/users/mutations';
import { UserValidator } from '@/api/users/user.validator';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  convertSelectToFields,
  getRealtorProfession,
} from '@/shared/utils';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { ConnectionType, InviteStatus, Prisma } from '@prisma/client';

@Injectable()
export class AgencyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly userValidator: UserValidator,
    private readonly entityService: EntityService,
    private readonly agencyValidator: AgencyValidator,
  ) {}

  public async create(
    data: AgencyCreateInput,
    { select }: AgencySelect,
  ): Promise<Agency> {
    return this.prismaService.$transaction(async (prisma) => {
      const { agencyEntity: agencyEntityData, ...ownerAgentData } = data;
      const ownerAgent = await this.createOwnerAgent(prisma, ownerAgentData);

      const agencyEntity = await this.createAgencyEntity(
        prisma,
        agencyEntityData,
      );

      await this.createEmploymentConnection(prisma, ownerAgent, agencyEntity);

      return prisma.entity.findUnique({
        where: { uuid: agencyEntity.uuid },
        select,
      });
    });
  }

  public async update(
    data: AgencyUpdateInput,
    where: AgencyWhereUniqueInput,
    { select }: AgencySelect,
    user: AuthUser,
  ): Promise<Agency> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.ensureAgencyIsUpdatable(prisma, where, user);

      const { avatar, ...updateData } = data;

      const preUpdateMutation = new EntityUpdateMutation(
        prisma,
        updateData,
        {
          uuid: true,
        },
        user,
      );

      preUpdateMutation.setAddress(data.address);

      const responseBeforeAvatarUpload = await prisma.entity.update({
        ...preUpdateMutation.build(),
        where,
      });

      const uploadedAvatarUrl = await this.entityService.uploadAvatar(
        avatar,
        responseBeforeAvatarUpload.uuid,
      );

      const postUpdateMutation = new EntityUpdateMutation(
        prisma,
        {},
        select,
        user,
      );

      postUpdateMutation.setAvatar(uploadedAvatarUrl);

      const responseAfterAvatarUpload = await prisma.entity.update({
        ...postUpdateMutation.build(),
        where: { uuid: responseBeforeAvatarUpload.uuid },
      });

      return responseAfterAvatarUpload;
    });
  }

  public async getOwner(
    select: EntitySelect | (keyof Entity)[],
    user: AuthUser,
    prisma?: PrismaTransactionClient,
  ): Promise<Entity> {
    // TODO: check if the user belongs to the agency
    const client = prisma ?? this.prismaService;

    const query = new EntityConnectionQuery([], {}, user);

    const selectFields = Array.isArray(select)
      ? select
      : convertSelectToFields(select.select);

    query
      .selectEntity(selectFields)
      .filterByActive()
      .filterByEmployment()
      .sortByOldest();

    const connection = await client.entityConnection.findFirst(query.build());

    return connection?.entity;
  }

  private async createOwnerAgent(
    prisma: PrismaTransactionClient,
    data: AgentCreateInput,
  ): Promise<AgentWhereUniqueInput> {
    await this.userValidator.ensureIsCreatable(prisma, data);

    const {
      entity: { avatar, ...entity },
      ...createData
    } = data;

    const realtorProfession = await getRealtorProfession(prisma);

    const preCreateMutation = new UserCreateMutation(prisma, {
      ...createData,
      profession: realtorProfession,
    });

    preCreateMutation.setEntity(entity);

    const responseBeforeAvatarUpload = await prisma.user.create({
      ...preCreateMutation.build(),
      select: {
        uuid: true,
        entity: {
          select: {
            uuid: true,
          },
        },
      },
    });

    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      avatar,
      responseBeforeAvatarUpload.entity.uuid,
    );

    const postCreateMutation = new UserUpdateMutation(
      prisma,
      {},
      { entity: { select: { uuid: true } } },
    );

    postCreateMutation.setEntityAvatar(uploadedAvatarUrl);

    const responseAfterAvatarUpload = await prisma.user.update({
      ...postCreateMutation.build(),
      where: { uuid: responseBeforeAvatarUpload.uuid },
    });

    return {
      uuid: responseAfterAvatarUpload.entity.uuid,
    };
  }

  private async createAgencyEntity(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<AgencyWhereUniqueInput> {
    await this.agencyValidator.ensureIsCreatable(prisma, data);

    const { avatar, ...createData } = data;

    const realtorProfession = await getRealtorProfession(prisma);

    const preCreateMutation = new EntityCreateMutation(prisma, createData, {
      uuid: true,
    });

    preCreateMutation
      .setAgencyType()
      .setAddress(data.address)
      .setProfession(realtorProfession);

    const responseBeforeAvatarUpload = await prisma.entity.create(
      preCreateMutation.build(),
    );

    const uploadedAvatarUrl = await this.entityService.uploadAvatar(
      avatar,
      responseBeforeAvatarUpload.uuid,
    );

    const postCreateMutation = new EntityUpdateMutation(
      prisma,
      {},
      { uuid: true },
    );

    postCreateMutation.setAvatar(uploadedAvatarUrl);

    const responseAfterAvatarUpload = await prisma.entity.update({
      ...postCreateMutation.build(),
      where: { uuid: responseBeforeAvatarUpload.uuid },
    });

    return {
      uuid: responseAfterAvatarUpload.uuid,
    };
  }

  private async createEmploymentConnection(
    prisma: PrismaTransactionClient,
    ownerAgentWhere: AgentWhereUniqueInput,
    agencyWhere: AgencyWhereUniqueInput,
  ): Promise<void> {
    const connectionData: Prisma.EntityConnectionCreateInput = {
      entity: { connect: { uuid: ownerAgentWhere.uuid } },
      entityOf: { connect: { uuid: agencyWhere.uuid } },
      type: ConnectionType.EMPLOYMENT,
      status: InviteStatus.ACCEPTED,
    };

    await prisma.entityConnection.create({
      data: connectionData,
    });
  }

  // TODO: move this to AgencyValidator when AgencyHooks are implemented
  private async ensureAgencyIsUpdatable(
    prisma: PrismaTransactionClient,
    where: AgencyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', where.uuid);

    const owner = await this.getOwner({}, user, prisma);

    if (!owner) {
      throw new ForbiddenException('You are not the owner of the agency');
    }
  }
}
