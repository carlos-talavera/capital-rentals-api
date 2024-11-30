import { Injectable } from '@nestjs/common';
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
  ): Promise<State[]> {
    const query = new StateQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.state.findMany(query.build());
  }
}
