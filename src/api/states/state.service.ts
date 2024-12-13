import { StatesArgs } from '@/api/states/dto';
import { State, StateSelect } from '@/api/states/models';
import { StateQuery } from '@/api/states/state.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class StateService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: StatesArgs,
    { select }: StateSelect,
    user: AuthUser,
  ): Promise<State[]> {
    const query = new StateQuery(select, where, user, args);

    return this.prismaService.state.findMany(query.build());
  }
}
