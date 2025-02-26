import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCreateInput,
  PropertyUpdateInput,
  PropertyWhereUniqueInput,
} from '@/api/properties/dto';
import { Property, PropertySelect } from '@/api/properties/models';
import {
  PropertyCreateMutation,
  PropertyDeleteMutation,
  PropertyUpdateMutation,
} from '@/api/properties/mutations';
import { PropertyQuery } from '@/api/properties/property.query';
import { PropertyValidator } from '@/api/properties/property.validator';
import { PropertyMediaService } from '@/api/property-media/property-media.service';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyValidator: PropertyValidator,
  ) {}

  public async findOne(
    { where }: PropertyArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    const query = new PropertyQuery(select, where, user);

    return this.prismaService.property.findFirst(query.build());
  }

  public async findAll(
    { where, ...args }: PropertiesArgs,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property[]> {
    const query = new PropertyQuery(select, where, user, args);

    return this.prismaService.property.findMany(query.build());
  }

  public async create(
    data: PropertyCreateInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsCreatable(prisma, data, user);

      const { media, details, ...createData } = data;

      const preCreateMutation = new PropertyCreateMutation(
        prisma,
        createData,
        select,
        user,
      );

      preCreateMutation
        .setAccess()
        .setDetails(details)
        .setAddress(details?.address);

      const responseBeforeMediaUpload = await prisma.property.create({
        data: preCreateMutation.build().data,
        select: {
          id: true,
          uuid: true,
        },
      });

      const uploadedMediaUrls = await this.propertyMediaService.upload(
        media,
        responseBeforeMediaUpload.id,
      );

      const postCreateMutation = new PropertyUpdateMutation(prisma, {}, select);

      postCreateMutation.setMediaToAdd(uploadedMediaUrls);

      const responseAfterMediaUpload = await prisma.property.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeMediaUpload.uuid },
      });

      return responseAfterMediaUpload;
    });
  }

  public async update(
    data: PropertyUpdateInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsUpdatable(prisma, where, user, data);

      // TODO: add type column in property media table to store document type (cadastral plan, for example)
      // TODO: this will allow to decouple specific document types from the property model
      const {
        cadastralPlan,
        mediaToAdd,
        mediaToRemove,
        foliosToAdd,
        foliosToRemove,
        details,
        ...updateData
      } = data;

      const preUpdateMutation = new PropertyUpdateMutation(
        prisma,
        updateData,
        select,
      );

      preUpdateMutation
        .setDetails(details)
        .setAddress(details?.address)
        .setResidentialDetails(details?.residentialDetails)
        .setMediaToRemove(mediaToRemove)
        .setFoliosToAdd(foliosToAdd)
        .setFoliosToRemove(foliosToRemove);

      const responseBeforeMediaUpload = await prisma.property.update({
        ...preUpdateMutation.build(),
        where,
        select: {
          id: true,
          uuid: true,
        },
      });

      const uploadedMediaUrls = await this.propertyMediaService.upload(
        mediaToAdd,
        responseBeforeMediaUpload.id,
      );

      const postUpdateMutation = new PropertyUpdateMutation(prisma, {}, select);

      postUpdateMutation.setMediaToAdd(uploadedMediaUrls);

      const responseAfterMediaUpload = await prisma.property.update({
        ...postUpdateMutation.build(),
        where: { uuid: responseBeforeMediaUpload.uuid },
      });

      return responseAfterMediaUpload;
    });
  }

  public async delete(
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsUpdatable(prisma, where, user);

      const deletedAt = new Date();

      const transactionQuery = new TransactionQuery(
        ['uuid'],
        { property: { uuid: where.uuid } },
        user,
      );

      const transactions = await prisma.transaction.findMany(
        transactionQuery.build(),
      );

      for (const transaction of transactions) {
        await prisma.transaction.update({
          where: {
            uuid: transaction.uuid,
          },
          data: {
            offers: {
              updateMany: {
                where: {},
                data: {
                  deletedAt,
                },
              },
            },
            participants: {
              updateMany: {
                where: {},
                data: {
                  deletedAt,
                },
              },
            },
            deletedAt,
          },
        });
      }

      const preDeleteMutation = new PropertyDeleteMutation(
        prisma,
        {
          deletedAt,
        },
        select,
      );

      preDeleteMutation
        .setMedia()
        .setAccesses()
        .setDetails()
        .setResidentialDetails()
        .setFolios();

      const response = await prisma.property.update({
        ...preDeleteMutation.build(),
        where,
      });

      return response;
    });
  }
}
