import { EntityCreateInput } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import { Errors } from '@/shared/constants';
import { PrismaTransactionClient } from '@/shared/types';
import { Injectable } from '@nestjs/common';
import { GraphQLError } from 'graphql';

@Injectable()
export class AgencyValidator {
  public async ensureIsCreatable(
    prisma: PrismaTransactionClient,
    data: EntityCreateInput,
  ): Promise<void> {
    const query = new EntityQuery(['uuid'], { deletedAt: null }, null, {
      bypassDefaultFilters: true,
    });
    query.filterByUnique(data);

    const agencyExists = await prisma.entity.findFirst(query.build());

    if (agencyExists) {
      throw new GraphQLError(Errors.AGENCY_ALREADY_EXISTS.message, {
        extensions: {
          code: Errors.AGENCY_ALREADY_EXISTS.code,
        },
      });
    }
  }
}
