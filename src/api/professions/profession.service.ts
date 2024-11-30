import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';
import { ProfessionQuery } from './profession.query';

@Injectable()
export class ProfessionService {
  constructor(private prismaService: PrismaService) {}

  async findAll(
    { where, ...args }: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    const query = new ProfessionQuery(select, where, args);
    query.filterByNonDeleted();

    return this.prismaService.profession.findMany(query.build());
  }
}
