import {
  PropertiesArgs,
  PropertyArgs,
  PropertyCaptureInput,
  PropertyListInput,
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
import {
  TransactionDeleteMutation,
  TransactionUpdateMutation,
} from '@/api/transactions/mutations';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { TransactionService } from '@/api/transactions/transaction.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { TransactionStatus } from '@prisma/client';

@Injectable()
export class PropertyService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly propertyMediaService: PropertyMediaService,
    private readonly propertyValidator: PropertyValidator,
    private readonly transactionService: TransactionService,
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

  public async list(
    data: PropertyListInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsListable(prisma, data);

      const {
        media,
        details: { address, ...details },
        ...createData
      } = data;

      const preCreateMutation = new PropertyCreateMutation(
        prisma,
        createData,
        { uuid: true },
        user,
      );

      preCreateMutation
        .setAccess()
        .setDetails(details)
        .setResidentialDetails()
        .setAddress(address);

      const responseBeforeMediaUpload = await prisma.property.create({
        ...preCreateMutation.build(),
      });

      const uploadedMediaUrls = await this.propertyMediaService.upload(
        media,
        responseBeforeMediaUpload.uuid,
      );

      const postCreateMutation = new PropertyUpdateMutation(
        prisma,
        {},
        select,
        user,
      );
      postCreateMutation.setImageMediaToAdd(uploadedMediaUrls);

      const responseAfterMediaUpload = await prisma.property.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeMediaUpload.uuid },
      });

      return responseAfterMediaUpload;
    });
  }

  public async capture(
    data: PropertyCaptureInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsCapturable(prisma, data, user);

      const {
        owner,
        media,
        details: { address, ...details },
        ...createData
      } = data;

      const preCreateMutation = new PropertyCreateMutation(
        prisma,
        createData,
        { uuid: true },
        user,
      );

      preCreateMutation
        .setOwner(owner)
        .setAccess()
        .setDetails(details)
        .setResidentialDetails()
        .setAddress(address);

      const responseBeforeMediaUpload = await prisma.property.create({
        ...preCreateMutation.build(),
      });

      const uploadedMediaUrls = await this.propertyMediaService.upload(
        media,
        responseBeforeMediaUpload.uuid,
      );

      const postCreateMutation = new PropertyUpdateMutation(
        prisma,
        {},
        select,
        user,
      );
      postCreateMutation.setImageMediaToAdd(uploadedMediaUrls);

      await this.transactionService.createDraft(
        {
          property: { connect: { uuid: responseBeforeMediaUpload.uuid } },
        },
        { select: { uuid: true } },
        user,
        prisma,
      );

      const responseAfterMediaUpload = await prisma.property.update({
        ...postCreateMutation.build(),
        where: { uuid: responseBeforeMediaUpload.uuid },
      });

      return responseAfterMediaUpload;
    });
  }

  public async publish(
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      await this.propertyValidator.ensureIsPublishable(prisma, where, user);

      const preUpdateMutation = new TransactionUpdateMutation(
        prisma,
        { status: TransactionStatus.IN_PROGRESS },
        {},
        user,
      );

      const query = new TransactionQuery(
        ['uuid'],
        { property: { uuid: where.uuid } },
        user,
      );

      const transaction = await prisma.transaction.findFirst(query.build());

      const response = await prisma.transaction.update({
        where: { uuid: transaction.uuid },
        ...preUpdateMutation.build(),
        select: {
          property: {
            select,
          },
        },
      });

      return response.property;
    });
  }

  public async update(
    data: PropertyUpdateInput,
    where: PropertyWhereUniqueInput,
    { select }: PropertySelect,
    user: AuthUser,
  ): Promise<Property> {
    return this.prismaService.$transaction(async (prisma) => {
      if (user) {
        await this.propertyValidator.ensureIsUpdatable(
          prisma,
          where,
          user,
          data,
        );
      }

      const {
        imageMediaToAdd,
        documentMediaToAdd,
        mediaToRemove,
        foliosToAdd,
        foliosToUpdate,
        foliosToRemove,
        owner,
        transaction,
        details: { address, residentialDetails, ...details } = {},
        ...updateData
      } = data;

      const preUpdateMutation = new PropertyUpdateMutation(
        prisma,
        updateData,
        {
          uuid: true,
        },
        user,
      );

      preUpdateMutation
        .setOwner(owner)
        .setDetails(details)
        .setAddress(address)
        .setResidentialDetails(residentialDetails)
        .setMediaToRemove(mediaToRemove)
        .setFoliosToAdd(foliosToAdd)
        .setFoliosToUpdate(foliosToUpdate)
        .setFoliosToRemove(foliosToRemove);

      const responseBeforeMediaUpload = await prisma.property.update({
        ...preUpdateMutation.build(),
        where,
      });

      const uploadedImageMediaUrls = await this.propertyMediaService.upload(
        imageMediaToAdd,
        responseBeforeMediaUpload.uuid,
      );

      const uploadedDocumentMediaUrls = await this.propertyMediaService.upload(
        documentMediaToAdd,
        responseBeforeMediaUpload.uuid,
      );

      const postUpdateMutation = new PropertyUpdateMutation(
        prisma,
        {},
        select,
        user,
      );

      postUpdateMutation.setImageMediaToAdd(uploadedImageMediaUrls);
      postUpdateMutation.setDocumentMediaToAdd(uploadedDocumentMediaUrls);

      await postUpdateMutation.setDraftTransaction(transaction, where);

      const responseAfterMediaUpload = await prisma.property.update({
        ...postUpdateMutation.build(),
        where: { uuid: responseBeforeMediaUpload.uuid },
      });

      if (mediaToRemove) {
        const urls = (
          await prisma.propertyMedia.findMany({
            where: {
              uuid: {
                in: mediaToRemove,
              },
            },
            select: {
              url: true,
            },
          })
        ).map(({ url }) => url);

        await this.propertyMediaService.delete(urls);
      }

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

      const transactionDeleteMutation = new TransactionDeleteMutation(prisma, {
        deletedAt,
      });

      for (const transaction of transactions) {
        await prisma.transaction.update({
          ...transactionDeleteMutation.build(),
          where: {
            uuid: transaction.uuid,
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
