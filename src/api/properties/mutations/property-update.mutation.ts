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
    if (isEmpty(media)) {
      return this;
    }

    return this.merge({
      media: {
        create: media.map((url) => ({
          url,
        })),
      },
    });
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

  public setFoliosToAdd(folios: string[]) {
    if (isEmpty(folios)) {
      return this;
    }

    return this.merge({
      folios: {
        create: folios.map((folio) => ({
          folio,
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

  public setAddress(
    address: NonNullable<PropertyUpdateInput['details']>['address'],
  ): this {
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
              update: {
                data: residentialDetails,
              },
            },
          },
        },
      },
    });
  }
}
