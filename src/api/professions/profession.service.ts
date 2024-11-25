import { Injectable } from '@nestjs/common';
import {
  FilterTransformationService,
  PrismaService,
  ProfessionFilterService,
} from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';

@Injectable()
export class ProfessionService {
  constructor(
    private prismaService: PrismaService,
    private filterTransformationService: FilterTransformationService,
    private professionFilterService: ProfessionFilterService,
  ) {}

  async findAll(
    args: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    args.where = this.filterTransformationService.transformWhere(args.where);
    const filter = this.professionFilterService
      .addExtraFilters(args.where)
      .addNonDeletedFilter()
      .buildFilter();

    return this.prismaService.profession.findMany({
      ...args,
      where: filter,
      select,
    });
  }
}
