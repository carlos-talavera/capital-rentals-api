import { Injectable } from '@nestjs/common';
import {
  FilterTransformationService,
  PrismaService,
  StateFilterService,
} from 'src/shared/modules';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';

@Injectable()
export class StateService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private stateFilterService: StateFilterService,
  ) {}

  async findAll(args: StatesArgs, { select }: StateSelect): Promise<State[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.stateFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.state.findMany({
      ...args,
      where: filter,
      select,
    });
  }
}
