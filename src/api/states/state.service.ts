import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { StatesArgs } from './dto';
import { State, StateSelect } from './models';

@Injectable()
export class StateService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(args: StatesArgs, { select }: StateSelect): Promise<State[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.state.findMany({ ...args, select });
  }
}
