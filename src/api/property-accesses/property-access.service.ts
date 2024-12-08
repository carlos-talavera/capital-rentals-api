import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaTransactionClient } from 'src/shared/types';
import { AgentService } from '../agents/agent.service';
import { Entity } from '../entities/models';
import { PropertyWhereUniqueInput } from '../properties/dto';
import { PropertyAccessQuery } from '../property-accesses/property-access.query';

@Injectable()
export class PropertyAccessService {
  constructor(private agentService: AgentService) {}

  async authorizePropertyAccess(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<void> {
    const hasDirectAccess = await this.hasDirectPropertyAccess(
      prisma,
      where,
      user,
    );

    if (hasDirectAccess) return;

    const hasAccessThroughAgency = await this.hasPropertyAccessThroughAgency(
      prisma,
      where,
      user,
    );

    if (!hasAccessThroughAgency) {
      throw new ForbiddenException('You do not have access to this property.');
    }
  }

  private async hasDirectPropertyAccess(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<boolean> {
    const query = new PropertyAccessQuery(
      ['uuid'],
      {
        uuid: where.uuid,
        status: InviteStatus.ACCEPTED,
      },
      user,
    );
    query.filterByAgent(user.entity);

    const directAccess = await prisma.propertyAccess.findFirst(query.build());

    return Boolean(directAccess);
  }

  private async hasPropertyAccessThroughAgency(
    prisma: PrismaTransactionClient,
    where: PropertyWhereUniqueInput,
    user: AuthUser,
  ): Promise<boolean> {
    const agency = await this.getUserAgency(prisma, user);

    const query = new PropertyAccessQuery(
      ['uuid'],
      {
        uuid: where.uuid,
        status: InviteStatus.ACCEPTED,
      },
      user,
    );

    query.filterByAgent({ uuid: agency.uuid });

    const accessThroughAgency = await prisma.propertyAccess.findFirst(
      query.build(),
    );

    return Boolean(accessThroughAgency);
  }

  private async getUserAgency(
    prisma: PrismaTransactionClient,
    user: AuthUser,
  ): Promise<Entity> {
    if (user.entity.type === EntityType.AGENT) {
      return await this.agentService.getAgency(prisma, user);
    }

    return user.entity;
  }
}
