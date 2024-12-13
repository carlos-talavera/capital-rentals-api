import { CityQuery } from '@/api/cities/city.query';
import { CitiesArgs } from '@/api/cities/dto';
import { City, CitySelect } from '@/api/cities/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CityService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: CitiesArgs,
    { select }: CitySelect,
    user: AuthUser,
  ): Promise<City[]> {
    const query = new CityQuery(select, where, user, args);

    return this.prismaService.city.findMany(query.build());
  }
}
