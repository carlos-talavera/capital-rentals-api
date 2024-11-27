import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { UserArgs, UsersArgs } from './dto';
import { User, UserSelect } from './models';
import { UserQuery } from './user.query';

@Injectable()
export class UserService {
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
    const query = new UserQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    return this.prismaService.user.findMany({
      ...args,
      ...query.build(),
    });
  }
}
