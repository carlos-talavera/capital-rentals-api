import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import { Entity, EntitySelect } from '@/api/entities/models';
import {
  EntityCreateMutation,
  EntityUpdateMutation,
} from '@/api/entities/mutations';
import { EntityDeleteMutation } from '@/api/entities/mutations/entity-delete.mutation';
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
import { LeadUpdateMutation } from '@/api/leads/mutations';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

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

      const { avatar, address, profession, ...createData } = data;

      const preCreateMutation = new EntityCreateMutation(
        prisma,
        createData,
        {
          uuid: true,
        },
        user,
      );

      preCreateMutation
        .setLeadType()
        .setAddress(address)
        .setProfession(profession)
        .setCreatedBy();

      const responseBeforeAvatarUpload = await prisma.entity.create(
        preCreateMutation.build(),
      );

      const uploadedAvatarUrl = await this.entityService.uploadAvatar(
        avatar,
        responseBeforeAvatarUpload.uuid,
      );

      const postCreateMutation = new EntityUpdateMutation(prisma, {}, select);

      postCreateMutation.setAvatar(uploadedAvatarUrl);

      const responseAfterAvatarUpload = await prisma.entity.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeAvatarUpload.uuid },
      });
      return responseAfterAvatarUpload;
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

      const { avatar, interests, address, profession, ...updateData } = data;

      const preUpdateMutation = new LeadUpdateMutation(
        prisma,
        updateData,
        { uuid: true, avatar: true },
        user,
      );

      preUpdateMutation.setAddress(address).setProfession(profession);

      await preUpdateMutation.setInterests(where, interests);

      const responseBeforeAvatarUpload = await prisma.entity.update({
        ...preUpdateMutation.build(),
        where,
      });

      const uploadedAvatarUrl = await this.entityService.uploadAvatar(
        avatar,
        responseBeforeAvatarUpload.uuid,
      );

      const postUpdateMutation = new LeadUpdateMutation(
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

      if (responseBeforeAvatarUpload.avatar && uploadedAvatarUrl) {
        await this.entityService.deleteAvatar(
          responseBeforeAvatarUpload.avatar,
        );
      }

      return responseAfterAvatarUpload;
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

      const preDeleteMutation = new EntityDeleteMutation(
        prisma,
        { deletedAt },
        select,
      );

      await preDeleteMutation.setAddressIfExists();

      preDeleteMutation.setConnections().setInterests();

      // TODO: check if offers should be deleted as well
      const response = await prisma.entity.update({
        ...preDeleteMutation.build(),
        where,
      });

      return response;
    });
  }
}
