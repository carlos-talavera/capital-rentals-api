import type { PropertySelect } from '@/api/properties/models';
import { BaseMutation } from '@/shared/mutations/base';
import type { PrismaTransactionClient } from '@/shared/types';
import type { Prisma } from '@prisma/client';

export class PropertyDeleteMutation extends BaseMutation<
  Prisma.PropertyUpdateInput,
  PropertySelect['select']
> {
  constructor(
    prisma: PrismaTransactionClient,
    data: { deletedAt: Date },
    select?: PropertySelect['select'],
  ) {
    super(prisma, data, select);
  }

  public setMedia(): this {
    return this.merge({
      media: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setAccesses(): this {
    return this.merge({
      accesses: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setFolios(): this {
    return this.merge({
      folios: {
        updateMany: {
          where: {},
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setDetails(): this {
    return this.merge({
      details: {
        update: {
          data: {
            deletedAt: this.data.deletedAt,
          },
        },
      },
    });
  }

  public setAddress(): this {
    if (!this.data.details) {
      this.data.details = { update: { data: { address: {} } } };
    }

    this.data.details.update.data.address.update = {
      deletedAt: this.data.deletedAt,
    };

    return this;
  }

  public setResidentialDetails(): this {
    if (!this.data.details) {
      this.data.details = { update: { data: { residentialDetails: {} } } };
    }

    this.data.details.update.data.residentialDetails.update = {
      deletedAt: this.data.deletedAt,
    };

    return this;
  }
}
