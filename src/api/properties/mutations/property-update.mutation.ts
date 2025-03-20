import { EntityCreateMutation } from '@/api/entities/mutations';
import type { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { type PropertyUpdateInput } from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import { PropertyQuery } from '@/api/properties/property.query';
import type {
  PropertyFolioCreateInput,
  PropertyFolioUpdateInput,
} from '@/api/property-folios/dto';
import type { PropertyOwnerCreateInput } from '@/api/property-owners/dto';
import type { TransactionUpdateDraftInput } from '@/api/transactions/dto';
import { TransactionUpdateMutation } from '@/api/transactions/mutations';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import type { AuthUser } from '@/shared/auth/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import { PropertyMediaType, type Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class PropertyUpdateMutation extends BaseMutation<
  Prisma.PropertyUpdateInput,
  PropertySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      PropertyUpdateInput,
      | 'imageMediaToAdd'
      | 'documentMediaToAdd'
      | 'mediaToRemove'
      | 'foliosToAdd'
      | 'foliosToUpdate'
      | 'foliosToRemove'
      | 'owner'
      | 'transaction'
      | 'details'
    >,
    select: PropertySelect['select'],
    user: AuthUser,
  ) {
    const activeDataSelect = !isEmpty(select)
      ? new PropertyQuery(select, {}, user).build().select
      : undefined;
    super(prisma, data, activeDataSelect, user);
  }

  public setImageMediaToAdd(media: string[]): this {
    return this.setMediaToAdd(media, PropertyMediaType.IMAGE);
  }

  public setDocumentMediaToAdd(media: string[]): this {
    return this.setMediaToAdd(media, PropertyMediaType.DOCUMENT);
  }

  public setMediaToRemove(media: string[]): this {
    if (isEmpty(media)) {
      return this;
    }

    return this.merge({
      media: {
        updateMany: {
          where: {
            uuid: {
              in: media,
            },
          },
          data: {
            deletedAt: new Date(),
          },
        },
      },
    });
  }

  public setFoliosToAdd(folios: PropertyFolioCreateInput[]) {
    if (isEmpty(folios)) {
      return this;
    }

    return this.merge({
      folios: {
        create: folios.map(({ folio, type }) => ({
          folio,
          type,
        })),
      },
    });
  }

  public setFoliosToUpdate(folios: PropertyFolioUpdateInput[]) {
    if (isEmpty(folios)) {
      return this;
    }

    return this.merge({
      folios: {
        update: folios.map(({ uuid, folio, type }) => ({
          where: {
            uuid,
          },
          data: {
            folio,
            type,
          },
        })),
      },
    });
  }

  public setFoliosToRemove(folios: string[]) {
    if (isEmpty(folios)) {
      return this;
    }

    return this.merge({
      folios: {
        updateMany: {
          where: {
            uuid: {
              in: folios,
            },
          },
          data: {
            deletedAt: new Date(),
          },
        },
      },
    });
  }

  public setDetails(
    details: Omit<
      PropertyUpdateInput['details'],
      'address' | 'residentialDetails'
    >,
  ): this {
    if (isEmpty(details)) {
      return this;
    }

    return this.merge({
      details: {
        update: {
          data: details,
        },
      },
    });
  }

  public setAddress(address: PropertyUpdateInput['details']['address']): this {
    if (isEmpty(address)) {
      return this;
    }

    return this.merge({
      details: {
        update: {
          data: {
            address: {
              update: {
                data: address,
              },
            },
          },
        },
      },
    });
  }

  public setOwner(owner: PropertyOwnerCreateInput): this {
    if (isEmpty(owner)) {
      return this;
    }

    const { address, profession, ...ownerData } = owner;

    const entityMutation = new EntityCreateMutation(
      this.prisma,
      ownerData,
      {},
      this.user,
    );

    entityMutation.setOwnerType().setProfession(profession).setAddress(address);

    const entityData = entityMutation.build().data;

    return this.merge({
      owner: {
        upsert: {
          create: {
            ...entityMutation.setCreatedBy().build().data,
            ...entityData,
          },
          update: entityData,
        },
      },
    });
  }

  public async setDraftTransaction(
    transaction: TransactionUpdateDraftInput,
    where: PropertyWhereUniqueInput,
  ): Promise<this> {
    if (isEmpty(transaction)) {
      return this;
    }

    const transactionQuery = new TransactionQuery(
      ['uuid'],
      {
        property: { uuid: where.uuid },
      },
      this.user,
    );

    transactionQuery.filterByDraft();

    const draftTransaction = await this.prisma.transaction.findFirst(
      transactionQuery.build(),
    );

    const { price, expireDate, publishDate, ...transactionData } = transaction;

    const transactionMutation = new TransactionUpdateMutation(
      this.prisma,
      transactionData,
      {},
      this.user,
    );

    transactionMutation.setExpireDate(expireDate);
    transactionMutation.setPublishDate(publishDate);

    await transactionMutation.setPrice(price, { uuid: draftTransaction.uuid });

    return this.merge({
      transactions: {
        update: {
          where: {
            uuid: draftTransaction.uuid,
          },
          data: transactionMutation.build().data,
        },
      },
    });
  }

  public setResidentialDetails(
    residentialDetails: PropertyUpdateInput['details']['residentialDetails'],
  ): this {
    if (isEmpty(residentialDetails)) {
      return this;
    }

    return this.merge({
      details: {
        update: {
          data: {
            residentialDetails: {
              update: residentialDetails,
            },
          },
        },
      },
    });
  }

  private setMediaToAdd(media: string[], type: PropertyMediaType): this {
    if (isEmpty(media)) {
      return this;
    }

    return this.merge({
      media: {
        create: media.map((url) => ({
          url,
          type,
        })),
      },
    });
  }
}
