import { EntityQuery } from '@/api/entities/entity.query';
import { EntityService } from '@/api/entities/entity.service';
import {
  EntityCreateMutation,
  EntityUpdateMutation,
} from '@/api/entities/mutations';
import { EntityDeleteMutation } from '@/api/entities/mutations/entity-delete.mutation';
import { PropertyDeleteMutation } from '@/api/properties/mutations';
import { PropertyQuery } from '@/api/properties/property.query';
import {
  PropertyOwnerArgs,
  PropertyOwnerCreateInput,
  PropertyOwnersArgs,
  PropertyOwnerUpdateInput,
  PropertyOwnerWhereUniqueInput,
} from '@/api/property-owners/dto';
import {
  PropertyOwner,
  PropertyOwnerSelect,
} from '@/api/property-owners/models';
import { PropertyOwnerValidator } from '@/api/property-owners/property-owner.validator';
import { TransactionDeleteMutation } from '@/api/transactions/mutations';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PropertyOwnerService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly entityService: EntityService,
    private readonly propertyOwnerValidator: PropertyOwnerValidator,
  ) {}

  public async findOne(
    { where }: PropertyOwnerArgs,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    const query = new EntityQuery(select, where, user);
    query.filterByPropertyOwnerType();

    return this.prismaService.entity.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: PropertyOwnersArgs,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner[]> {
    const query = new EntityQuery(select, where, user, args);
    query.filterByPropertyOwnerType();

    return this.prismaService.entity.findMany(query.build());
  }

  public async create(
    data: PropertyOwnerCreateInput,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyOwnerValidator.ensureIsCreatable(prisma, data, user);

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
        .setOwnerType()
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

      const postCreateMutation = new EntityUpdateMutation(
        prisma,
        {},
        select,
        user,
      );

      postCreateMutation.setAvatar(uploadedAvatarUrl);

      const responseAfterAvatarUpload = await prisma.entity.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeAvatarUpload.uuid },
      });

      return responseAfterAvatarUpload;
    });
  }

  public async update(
    data: PropertyOwnerUpdateInput,
    where: PropertyOwnerWhereUniqueInput,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyOwnerValidator.ensureIsUpdatable(prisma, where, user);

      const { avatar, address, profession, ...updateData } = data;

      const preUpdateMutation = new EntityUpdateMutation(prisma, updateData, {
        uuid: true,
        avatar: true,
      });

      preUpdateMutation.setAddress(address).setProfession(profession);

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

      if (responseBeforeAvatarUpload.avatar && uploadedAvatarUrl) {
        await this.entityService.deleteAvatar(
          responseBeforeAvatarUpload.avatar,
        );
      }

      return responseAfterAvatarUpload;
    });
  }

  public async delete(
    where: PropertyOwnerWhereUniqueInput,
    { select }: PropertyOwnerSelect,
    user: AuthUser,
  ): Promise<PropertyOwner> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyOwnerValidator.ensureIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const propertyQuery = new PropertyQuery(
        ['uuid'],
        { owner: { uuid: where.uuid } },
        user,
      );

      propertyQuery.selectTransactions(['uuid']);

      const properties = await prisma.property.findMany(propertyQuery.build());

      const propertyDeleteMutation = new PropertyDeleteMutation(
        prisma,
        { deletedAt },
        select,
      );

      propertyDeleteMutation
        .setMedia()
        .setAccesses()
        .setDetails()
        .setResidentialDetails()
        .setFolios();

      const transactionDeleteMutation = new TransactionDeleteMutation(prisma, {
        deletedAt,
      });

      transactionDeleteMutation.setOffers().setParticipants();

      for (const property of properties) {
        await prisma.property.update({
          ...propertyDeleteMutation.build(),
          where: { uuid: property.uuid },
        });

        for (const transaction of property.transactions) {
          await prisma.transaction.update({
            ...transactionDeleteMutation.build(),
            where: { uuid: transaction.uuid },
          });
        }
      }

      const preDeleteMutation = new EntityDeleteMutation(
        prisma,
        { deletedAt },
        select,
      );

      await preDeleteMutation.setAddressIfExists();

      preDeleteMutation.setConnections();

      // TODO: check if offers should be deleted as well
      const response = await prisma.entity.update({
        ...preDeleteMutation.build(),
        where,
      });

      return response;
    });
  }
}
