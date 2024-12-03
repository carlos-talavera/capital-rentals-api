import { AuthUser } from 'src/shared/auth/models';
import { BaseQuery } from 'src/shared/queries/base';
import { QueryOptions } from 'src/shared/types';
import {
  ParticipantOrderByInput,
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
} from './dto';
import { ParticipantSelect } from './models';

export class ParticipantQuery extends BaseQuery<
  ParticipantSelect['select'],
  ParticipantWhereInput,
  ParticipantWhereUniqueInput,
  ParticipantOrderByInput
> {
  constructor(
    select: ParticipantSelect['select'] | (keyof ParticipantSelect['select'])[],
    where: ParticipantWhereInput,
    user: AuthUser,
    options?: QueryOptions<
      ParticipantOrderByInput,
      ParticipantWhereUniqueInput
    >,
  ) {
    super(select, where, user, options);

    this.filterByNonDeleted();
  }
}
