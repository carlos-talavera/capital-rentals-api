import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { CityQuery } from './city.query';
import { CitiesArgs } from './dto';
import { City, CitySelect } from './models';

@Injectable()
export class CityService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(args: CitiesArgs, { select }: CitySelect): Promise<City[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new CityQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.city.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
  }
}
