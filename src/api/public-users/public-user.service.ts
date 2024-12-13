import { PublicUserArgs } from '@/api/public-users/dto';
import { PublicUser, PublicUserSelect } from '@/api/public-users/models';
import { UserQuery } from '@/api/users/user.query';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/modules';

@Injectable()
export class PublicUserService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findOne(
    { where }: PublicUserArgs,
    { select }: PublicUserSelect,
  ): Promise<PublicUser> {
    const query = new UserQuery(
      select,
      {
        ...where,
        deletedAt: null,
      },
      null,
      {
        bypassDefaultFilters: true,
      },
    );

    return this.prismaService.user.findFirst(query.build());
  }
}
