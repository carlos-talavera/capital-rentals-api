import { Injectable } from '@nestjs/common';
import { FilterService, PrismaService } from 'src/shared/modules';
import { LeadInterestsArgs } from './dto';
import { LeadInterest, LeadInterestSelect } from './models';

@Injectable()
export class LeadInterestService {
  constructor(
    private prismaService: PrismaService,
    private filterService: FilterService,
  ) {}

  async findAll(
    args: LeadInterestsArgs,
    { select }: LeadInterestSelect,
  ): Promise<LeadInterest[]> {
    args.where = this.filterService.transformWhere(args.where);

    return this.prismaService.entityInterest.findMany({ ...args, select });
  }
}
