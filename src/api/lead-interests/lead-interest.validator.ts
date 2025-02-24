import {
  LeadInterestCreateInput,
  LeadInterestUpdateInput,
  LeadInterestWhereUniqueInput,
} from '@/api/lead-interests/dto';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import { LeadService } from '@/api/leads/lead.service';
import { AuthUser } from '@/shared/auth/models';
import { PrismaTransactionClient } from '@/shared/types';
import {
  checkRecordExistence,
  validatePropertyDetailsUpdate,
} from '@/shared/utils';
import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class LeadInterestValidator {
  constructor(private readonly leadService: LeadService) {}

  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: LeadInterestCreateInput,
    user: AuthUser,
  ): Promise<void> {
    await this.leadService.ensureLeadIsUpdatable(
      prisma,
      data.entity.connect,
      user,
    );

    validatePropertyDetailsUpdate(data.interestDetails, data.propertyUses);
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: LeadInterestWhereUniqueInput,
    user: AuthUser,
    data?: LeadInterestUpdateInput,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entityInterest', where.uuid);

    const query = new LeadInterestQuery(
      ['uuid', 'propertyUses'],
      { uuid: where.uuid },
      user,
    );

    const leadInterest = await prisma.entityInterest.findFirst(query.build());

    if (!leadInterest) {
      throw new NotFoundException('Lead interest not found');
    }

    if (!data) return;

    validatePropertyDetailsUpdate(
      data.interestDetails,
      leadInterest.propertyUses,
    );
  }
}
