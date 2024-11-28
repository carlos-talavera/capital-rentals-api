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
    { where, ...args }: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    where = this.filterTransformationService.transformWhere(where);
    const query = new ProfessionQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.profession.findMany(query.build());
  }
}
