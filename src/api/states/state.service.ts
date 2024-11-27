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

  async findAll(args: StatesArgs, { select }: StateSelect): Promise<State[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new StateQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.state.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
  }
}
