import { ProfessionsArgs } from '@/api/professions/dto';
import { ProfessionSelect } from '@/api/professions/models';
import { ProfessionQuery } from '@/api/professions/profession.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { Injectable } from '@nestjs/common';
import { Profession } from '@prisma/client';

@Injectable()
export class ProfessionService {
  constructor(private readonly prismaService: PrismaService) {}

  public async findAll(
    { where, ...args }: ProfessionsArgs,
    { select }: ProfessionSelect,
    user: AuthUser,
  ): Promise<Profession[]> {
    const query = new ProfessionQuery(select, where, user, args);

    return this.prismaService.profession.findMany(query.build());
  }
}
