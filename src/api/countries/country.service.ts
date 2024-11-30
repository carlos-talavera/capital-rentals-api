import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/modules';
import { CountryQuery } from './country.query';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Injectable()
export class CountryService {
  constructor(private prismaService: PrismaService) {}

  async findAll(
    { where, ...args }: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    const query = new CountryQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.country.findMany(query.build());
  }
}
