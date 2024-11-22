import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { UserArgs, UsersArgs } from './dto';
import { User, UserSelect } from './models';

@Injectable()
export class UserService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findOne(args: UserArgs, { select }: UserSelect): Promise<User> {
    const response = await this.prismaService.user.findUnique({
      ...args,
      select,
    });

    if (!response || response.deletedAt) {
      return null;
    }
  }

  async findAll(args: UsersArgs, { select }: UserSelect): Promise<User[]> {
    args.where = this.filterService.transformWhere(args.where);
    args.where = {
      ...args.where,
      deletedAt: null,
    };

    return this.prismaService.user.findMany({ ...args, select });
  }
}
