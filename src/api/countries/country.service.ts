import { CountryQuery } from '@/api/countries/country.query';
import { CountriesArgs } from '@/api/countries/dto';
import { Country, CountrySelect } from '@/api/countries/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CountryService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    const query = new CountryQuery(select, where, null, args);

    return this.prismaService.country.findMany(query.build());
  }
}
