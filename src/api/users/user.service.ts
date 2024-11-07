import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { UserArgs, UserCreateInput, UsersArgs } from './dto';
import { User, UserSelect } from './models';

@Injectable()
export class UserService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findOne(args: UserArgs, { select }: UserSelect): Promise<User> {
    return this.prismaService.user.findUnique({ ...args, select });
  }

  async findAll(args: UsersArgs, { select }: UserSelect): Promise<User[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.user.findMany({ ...args, select });
  }

  async create(
    { email, ...data }: UserCreateInput,
    { select }: UserSelect,
  ): Promise<User> {
    const response = await this.prismaService.user.upsert({
      select,
      where: { email },
      update: { email, ...data },
      create: { email, ...data },
    });

    return response;
  }
}
