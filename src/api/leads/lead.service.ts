import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import {
  LeadArgs,
  LeadCreateInput,
  LeadsArgs,
  LeadUpdateInput,
  LeadWhereUniqueInput,
} from '@/api/leads/dto';
import { LeadValidator } from '@/api/leads/lead.validator';
import { Lead, LeadSelect } from '@/api/leads/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { formatCitiesForConnection, getCreatorUuid } from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { EntityType, Prisma } from '@prisma/client';

@Injectable()
export class LeadService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly entityService: EntityService,
    private readonly leadValidator: LeadValidator,
  ) {}

  public async findOne(
    { where }: LeadArgs,
    { select }: LeadSelect,
    user: AuthUser,
  ): Promise<Lead> {
    const query = new EntityQuery(select, where, user);
    query.filterByLeadType();

    return this.prismaService.entity.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: LeadsArgs,
    { select }: LeadSelect,
    user: AuthUser,
  ): Promise<Lead[]> {
    const query = new EntityQuery(select, where, user, args);
    query.filterByLeadType();

    return this.prismaService.entity.findMany(query.build());
  }

  public async create(
    data: LeadCreateInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.leadValidator.ensureIsCreatable(prisma, data, user);

      const createData = await this.prepareCreatePayload(data, user);

      const response = await prisma.entity.create({
        data: createData,
        select,
      });

      return response;
    });
  }

  public async update(
    data: LeadUpdateInput,
    where: LeadWhereUniqueInput,
    { select }: EntitySelect,
    user: AuthUser,
  ): Promise<Entity> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.leadValidator.ensureIsUpdatable(prisma, where, user);

      const updateData = await this.prepareUpdatePayload(data, where, user);

      const response = await prisma.entity.update({
        where,
        data: updateData,
        select,
      });

      return response;
    });
  }

  public async delete(
    where: LeadWhereUniqueInput,
    { select }: LeadSelect,
    user: AuthUser,
  ): Promise<Lead> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.leadValidator.ensureIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      await prisma.entityInterest.updateMany({
        where: {
          entity: {
            uuid: where.uuid,
          },
        },
        data: {
          deletedAt,
        },
      });

      const interestQuery = new LeadInterestQuery(
        ['id'],
        {
          entity: {
            uuid: where.uuid,
          },
        },
        user,
        {
          bypassDefaultFilters: true,
        },
      );
      interestQuery.selectDetails(['id']);

      const interests = await prisma.entityInterest.findMany(
        interestQuery.build(),
      );

      await Promise.all(
        interests.map((interest) => {
          return Promise.all([
            prisma.propertyDetail.update({
              where: { id: interest.interestDetails.id },
              data: {
                deletedAt,
                residentialDetails: { update: { data: { deletedAt } } },
              },
            }),
            prisma.entityInterestCity.updateMany({
              where: { entityInterestId: interest.id },
              data: { deletedAt },
            }),
          ]);
        }),
      );

      // TODO: check if offers should be deleted as well
      const response = await prisma.entity.update({
        where,
        data: {
          deletedAt,
          address: {
            update: {
              data: {
                deletedAt,
              },
            },
          },
          interests: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
          connections: {
            updateMany: {
              where: {},
              data: {
                deletedAt,
              },
            },
          },
        },
        select,
      });

      return response;
    });
  }

  private async prepareCreatePayload(
    data: LeadCreateInput,
    user: AuthUser,
  ): Promise<Prisma.EntityCreateInput> {
    const { avatar, ...leadData } = data;

    // TODO: use lead created ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    const creatorUuid = getCreatorUuid(user);

    const createData: Prisma.EntityCreateInput = {
      ...leadData,
      type: EntityType.LEAD,
      address: {
        create: leadData.address,
      },
      createdBy: {
        connect: {
          uuid: creatorUuid,
        },
      },
    };

    if (uploadedAvatarUrl) {
      createData.avatar = uploadedAvatarUrl;
    }

    return createData;
  }

  private async prepareUpdatePayload(
    data: LeadUpdateInput,
    where: LeadWhereUniqueInput,
    user: AuthUser,
  ): Promise<Prisma.EntityUpdateInput> {
    const { interests, avatar, ...leadData } = data;

    const activeInterestQuery = new LeadInterestQuery(
      ['uuid'],
      {
        entity: where,
        moveInDate: {
          gt: new Date(),
        },
      },
      user,
    );

    const activeInterest = await this.prismaService.entityInterest.findFirst(
      activeInterestQuery.build(),
    );

    const updateData: Prisma.EntityUpdateInput = {
      ...leadData,
      address: {
        update: data.address,
      },
      interests: {},
    };

    if (interests) {
      const {
        interestDetails,
        citiesToAdd,
        citiesToRemove,
        moveInDate,
        ...interestData
      } = interests;

      const updateInterestData: Prisma.EntityInterestUpdateInput = {
        ...interestData,
        moveInDate: new Date(moveInDate),
        interestDetails: {
          update: {
            data: {
              ...interestDetails,
              address: {
                update: interestDetails.address,
              },
              residentialDetails: {},
            },
          },
        },
        cities: {
          deleteMany: {
            cityId: {
              in: citiesToRemove,
            },
          },
          create: formatCitiesForConnection(citiesToAdd),
        },
      };

      if (interestDetails.residentialDetails) {
        updateInterestData.interestDetails.update.data.residentialDetails = {
          update: interestDetails.residentialDetails,
        };
      }

      updateData.interests.update = {
        where: { uuid: activeInterest.uuid },
        data: updateInterestData,
      };
    }

    // TODO: use lead updated ID to generate the key prefix
    const uploadedAvatarUrl = await this.entityService.uploadAvatar(avatar, 0);

    if (uploadedAvatarUrl) {
      updateData.avatar = uploadedAvatarUrl;
    }

    return updateData;
  }
}
