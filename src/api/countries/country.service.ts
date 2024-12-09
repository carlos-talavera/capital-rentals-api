import { Injectable } from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { CountryQuery } from './country.query';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Injectable()
export class CountryService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: CountriesArgs,
    { select }: CountrySelect,
    user: AuthUser,
  ): Promise<Country[]> {
    const query = new CountryQuery(select, where, user, args);

    return this.prismaService.country.findMany(query.build());
  }
}
