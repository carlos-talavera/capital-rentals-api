import { Injectable } from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';
import { StateQuery } from './state.query';

@Injectable()
export class StateService {
  constructor(private prismaService: PrismaService) {}

  async findAll(
    { where, ...args }: StatesArgs,
    { select }: StateSelect,
    user: AuthUser,
  ): Promise<State[]> {
    const query = new StateQuery(select, where, user, args);
    query.filterByNonDeleted();

    return this.prismaService.state.findMany(query.build());
  }
}
