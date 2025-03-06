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
      await this.propertyValidator.ensureIsListable(prisma, data, user);

      const {
        media,
        details: { address, ...details },
        ...createData
      } = data;

      const preCreateMutation = new PropertyCreateMutation(
        prisma,
        createData,
        { id: true },
        user,
      );

      preCreateMutation
        .setAccess()
        .setDetails(details)
        .setResidentialDetails()
        .setAddress(address);

      const responseBeforeMediaUpload = await prisma.property.create({
        data: preCreateMutation.build().data,
      });

      const uploadedMediaUrls = await this.propertyMediaService.upload(
        media,
        responseBeforeMediaUpload.id,
      );

      const postCreateMutation = new PropertyUpdateMutation(prisma, {}, select);
      postCreateMutation.setImageMediaToAdd(uploadedMediaUrls);

      const responseAfterMediaUpload = await prisma.property.update({
        ...postCreateMutation.build(),
        where: { id: responseBeforeMediaUpload.id },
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
        { id: true, uuid: true },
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
        responseBeforeMediaUpload.id,
      );

      const postCreateMutation = new PropertyUpdateMutation(prisma, {}, select);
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
        where: { id: responseBeforeMediaUpload.id },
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
      await this.propertyValidator.ensureIsUpdatable(prisma, where, user, data);

      // TODO: add type column in property media table to store document type (cadastral plan, for example)
      // TODO: this will allow to decouple specific document types from the property model
      const {
        cadastralPlan,
        imageMediaToAdd,
        documentMediaToAdd,
        mediaToRemove,
        foliosToAdd,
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
          id: true,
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
        .setFoliosToRemove(foliosToRemove);

      const responseBeforeMediaUpload = await prisma.property.update({
        ...preUpdateMutation.build(),
        where,
      });

      const uploadedImageMediaUrls = await this.propertyMediaService.upload(
        imageMediaToAdd,
        responseBeforeMediaUpload.id,
      );

      const uploadedDocumentMediaUrls = await this.propertyMediaService.upload(
        documentMediaToAdd,
        responseBeforeMediaUpload.id,
        true, // TODO: remove when real storage is implemented, for now it's only for testing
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
        where: { id: responseBeforeMediaUpload.id },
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
