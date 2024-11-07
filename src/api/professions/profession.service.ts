import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';

@Injectable()
export class ProfessionService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(
    args: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.profession.findMany({ ...args, select });
  }
}
