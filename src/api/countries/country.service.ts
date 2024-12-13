import { CountryQuery } from '@/api/countries/country.query';
import { CountriesArgs } from '@/api/countries/dto';
import { Country, CountrySelect } from '@/api/countries/models';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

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
