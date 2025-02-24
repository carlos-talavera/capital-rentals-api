import { EntityQuery } from '@/api/entities/entity.query';
import { LeadCreateInput, LeadWhereUniqueInput } from '@/api/leads/dto';
import { AuthUser } from '@/shared/auth/models';
import { Errors } from '@/shared/constants';
import { PrismaTransactionClient } from '@/shared/types';
import { checkRecordExistence } from '@/shared/utils';
import { Injectable, NotFoundException } from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class LeadValidator {
  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: LeadCreateInput,
    user: AuthUser,
  ): Promise<void> {
    const query = new EntityQuery(['uuid'], {}, user, {
      bypassDefaultFilters: true,
    });

    query.filterByUnique(data);

    const entity = await prisma.entity.findFirst(query.build());

    if (entity) {
      throw new GraphQLError(Errors.EMAIL_PHONE_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.EMAIL_PHONE_ALREADY_EXISTS.code,
        },
      });
    }
  }

  public async ensureIsUpdatable(
    prisma: PrismaTransactionClient,
    where: LeadWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    await checkRecordExistence(prisma, 'entity', where.uuid);

    const query = new EntityQuery(
      ['uuid'],
      {
        uuid: where.uuid,
      },
      user,
    );
    query.filterByLeadType();

    const lead = await prisma.entity.findFirst(query.build());

    if (!lead) {
      throw new NotFoundException('Lead not found');
    }
  }
}
