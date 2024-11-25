import { Injectable } from '@nestjs/common';
import {
  CountryFilterService,
  FilterTransformationService,
  PrismaService,
} from 'src/shared/modules';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Injectable()
export class CountryService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private countryFilterService: CountryFilterService,
  ) {}

  async findAll(
    args: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.countryFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.country.findMany({
      ...args,
      where: filter,
      select,
    });
  }
}
