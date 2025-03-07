import { EntityQuery } from '@/api/entities/entity.query';
import { EntityUpdateMutation } from '@/api/entities/mutations';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import { LeadInterestUpdateMutation } from '@/api/lead-interests/mutations';
import type { LeadUpdateInput, LeadWhereUniqueInput } from '@/api/leads/dto';
import type { LeadSelect } from '@/api/leads/models';
import type { AuthUser } from '@/shared/auth/models';
import type { PrismaTransactionClient } from '@/shared/types';
import { isEmpty } from 'lodash';

export class LeadUpdateMutation extends EntityUpdateMutation {
  constructor(
    prisma: PrismaTransactionClient,
    data: Omit<LeadUpdateInput, 'address' | 'interests'>,
    select: LeadSelect['select'],
    user: AuthUser,
  ) {
    const activeDataSelect = !isEmpty(select)
      ? new EntityQuery(select, {}, user).build().select
      : undefined;
    super(prisma, data, activeDataSelect, user);
  }

  public async setInterests(
    where: LeadWhereUniqueInput,
    interests: LeadUpdateInput['interests'],
  ): Promise<this> {
    if (isEmpty(interests)) {
      return this;
    }

    const activeInterestQuery = new LeadInterestQuery(
      ['uuid'],
      {
        entity: where,
        moveInDate: {
          gt: new Date(),
        },
      },
      this.user,
    );

    const activeInterest = await this.prisma.entityInterest.findFirst(
      activeInterestQuery.build(),
    );

    if (!activeInterest) {
      return this;
    }

    const {
      interestDetails: { residentialDetails, ...interestDetails },
      citiesToAdd,
      citiesToRemove,
      moveInDate,
      ...interestData
    } = interests;

    const interestMutation = new LeadInterestUpdateMutation(
      this.prisma,
      interestData,
      {},
      this.user,
    );

    interestMutation
      .setMoveInDate(moveInDate)
      .setInterestDetails(interestDetails)
      .setCitiesToAdd(citiesToAdd)
      .setCitiesToRemove(citiesToRemove)
      .setResidentialDetails(residentialDetails);

    return this.merge({
      interests: {
        update: {
          where: { uuid: activeInterest.uuid },
          data: interestMutation.build().data,
        },
      },
    });
  }
}
