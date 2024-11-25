import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { UserArgs, UsersArgs } from './dto';
import { User, UserSelect } from './models';

@Injectable()
export class UserService {
  private filter: Prisma.UserWhereInput = {};

  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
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
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.user.findMany({ ...args, where: filter, select });
  }

  addNonDeletedFilter(): this {
    this.filter = {
      ...this.filter,
      deletedAt: null,
    };

    return this;
  }

  addExtraFilters(filters: Prisma.UserWhereInput): this {
    this.filter = {
      ...this.filter,
      ...filters,
    };

    return this;
  }

  buildFilter(): Prisma.UserWhereInput {
    const builtFilter = this.filter;
    this.filter = {};
    return builtFilter;
  }
}
