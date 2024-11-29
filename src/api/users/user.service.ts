import { ConflictException, Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { checkRecordExistence } from 'src/shared/utils';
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

  async findAll(
    { where, ...args }: UsersArgs,
    { select }: UserSelect,
  ): Promise<User[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new UserQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.user.findMany(query.build());
  }

  async ensureUserIsCreatable(
    prisma: PrismaTransactionClient,
    email: string,
  ): Promise<void> {
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      throw new ConflictException('User already exists');
    }
  }

  async ensureUserIsUpdatable(
    prisma: PrismaTransactionClient,
    uuid: string,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'user', uuid);
  }
}
