import type {
  AppointmentOrderByInput,
  AppointmentWhereInput,
  AppointmentWhereUniqueInput,
} from '@/api/appointments/dto';
import type { AppointmentSelect } from '@/api/appointments/model';
import type { EntityWhereUniqueInput } from '@/api/entities/dto';
import type { AuthUser } from '@/shared/auth/models';
import { BaseQuery } from '@/shared/queries/base';
import type { QueryOptions } from '@/shared/types';

export class AppointmentQuery extends BaseQuery<
  AppointmentSelect['select'],
  AppointmentWhereInput,
  AppointmentWhereUniqueInput,
  AppointmentOrderByInput[]
> {
  constructor(
    select: AppointmentSelect['select'] | (keyof AppointmentSelect['select'])[],
    where: AppointmentWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      AppointmentOrderByInput[],
      AppointmentWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    if (user.agency) {
      this.filterByEntityCreatedBy(user.agency);
    } else {
      this.filterByEntityCreatedBy(user.entity);
    }

    if (this.select?.transaction?.select?.property?.select?.media) {
      this.selectNonDeletedTransactionPropertyMedia();
    }

    this.filterByNonDeleted();
  }

  private filterByEntityCreatedBy(where: EntityWhereUniqueInput): this {
    this.addCondition({ entity: { createdBy: { uuid: where.uuid } } });
    return this;
  }

  private selectNonDeletedTransactionPropertyMedia(): this {
    this.select.transaction.select.property.select.media.where = {
      deletedAt: null,
    };

    return this;
  }
}
