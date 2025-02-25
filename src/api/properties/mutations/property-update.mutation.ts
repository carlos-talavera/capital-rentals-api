import { type PropertyUpdateInput } from '@/api/properties/dto';
import type { PropertySelect } from '@/api/properties/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import type { Prisma } from '@prisma/client';
import { isEmpty } from 'lodash';

export class PropertyUpdateMutation extends BaseMutation<
  Prisma.PropertyUpdateInput,
  PropertySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<
      PropertyUpdateInput,
      | 'mediaToAdd'
      | 'mediaToRemove'
      | 'foliosToAdd'
      | 'foliosToRemove'
      | 'details'
    >,
    select?: PropertySelect['select'],
  ) {
    super(prisma, data, select);
  }

  public setMediaToAdd(media: string[]): this {
    if (!isEmpty(media)) {
      this.data.media.create = media.map((url) => ({
        url,
      }));
    }

    return this;
  }

  public setMediaToRemove(media: string[]): this {
    if (!isEmpty(media)) {
      this.data.media.updateMany = {
        where: {
          uuid: {
            in: media,
          },
        },
        data: {
          deletedAt: new Date(),
        },
      };
    }

    return this;
  }

  public setFoliosToAdd(folios: string[]) {
    if (!isEmpty(folios)) {
      this.data.folios = {
        create: folios.map((folio) => ({
          folio,
        })),
      };
    }

    return this;
  }

  public setFoliosToRemove(folios: string[]) {
    if (!isEmpty(folios)) {
      this.data.folios = {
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
      };
    }

    return this;
  }

  public setDetails(
    details: Omit<
      PropertyUpdateInput['details'],
      'address' | 'residentialDetails'
    >,
  ): this {
    if (!details) {
      return this;
    }

    if (!this.data.details) {
      this.data.details = { update: { data: {} } };
    }

    this.data.details.update.data = details;

    return this;
  }

  public setAddress(
    address: NonNullable<PropertyUpdateInput['details']>['address'],
  ): this {
    if (!address) {
      return this;
    }

    if (!this.data.details) {
      this.data.details = { update: { data: { address: {} } } };
    }

    this.data.details.update.data.address = { update: address };

    return this;
  }

  public setResidentialDetails(
    residentialDetails: PropertyUpdateInput['details']['residentialDetails'],
  ): this {
    if (!residentialDetails) {
      return this;
    }

    if (!this.data.details) {
      this.data.details = { update: { data: { residentialDetails: {} } } };
    }

    this.data.details.update.data.residentialDetails = {
      update: residentialDetails,
    };

    return this;
  }
}
