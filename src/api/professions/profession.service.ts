import { ProfessionsArgs } from '@/api/professions/dto';
import { ProfessionSelect } from '@/api/professions/models';
import { ProfessionQuery } from '@/api/professions/profession.query';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { Profession } from '@prisma/client';

@Injectable()
export class ProfessionService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: ProfessionsArgs,
    { select }: ProfessionSelect,
  ): Promise<Profession[]> {
    const query = new ProfessionQuery(select, where, null, args);

    return this.prismaService.profession.findMany(query.build());
  }
}
