import { Injectable } from '@nestjs/common';
import { FilterTransformationService, PrismaService } from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';
import { ProfessionQuery } from './profession.query';

@Injectable()
export class ProfessionService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
  ) {}

  async findAll(
    args: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const query = new ProfessionQuery({
      select,
      where: args.where,
      orderBy: args.orderBy,
    });
    query.filterByNonDeleted();

    const { where, orderBy, ...builtQuery } = query.build();

    return this.prismaService.profession.findMany({
      ...args,
      select: builtQuery.select,
      where,
      orderBy,
    });
  }
}
