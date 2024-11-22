import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { CountriesArgs } from './dto';
import { Country, CountrySelect } from './models';

@Injectable()
export class CountryService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(
    args: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    args.where = this.filterService.transformWhere(args.where);
    args.where = {
      ...args.where,
      deletedAt: null,
    };

    return this.prismaService.country.findMany({ ...args, select });
  }
}
