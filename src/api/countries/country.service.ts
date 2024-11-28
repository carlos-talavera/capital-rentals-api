import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { CountryQuery } from './country.query';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Injectable()
export class CountryService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    { where, ...args }: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new CountryQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.country.findMany(query.build());
  }
}
