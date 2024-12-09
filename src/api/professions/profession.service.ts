import { Injectable } from '@nestjs/common';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { ProfessionsArgs } from './dto';
import { Profession, ProfessionSelect } from './models';
import { ProfessionQuery } from './profession.query';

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
