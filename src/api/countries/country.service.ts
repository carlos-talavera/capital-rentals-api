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
    args: CountriesArgs,
    { select }: CountrySelect,
  ): Promise<Country[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new CountryQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.country.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
  }
}
