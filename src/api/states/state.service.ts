import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';
import { StateQuery } from './state.query';

@Injectable()
export class StateService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    { where, ...args }: StatesArgs,
    { select }: StateSelect,
  ): Promise<State[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new StateQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.state.findMany(query.build());
  }
}
