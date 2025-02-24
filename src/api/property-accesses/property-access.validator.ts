import { AgentService } from '@/api/agents/agent.service';
import { Entity } from '@/api/entities/models';
import type { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { PropertyAccessQuery } from '@/api/property-accesses/property-access.query';
import type { AuthUser } from '@/shared/auth/models';
import type { PrismaTransactionClient } from '@/shared/types';
import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType } from '@prisma/client';

@Injectable()
export class PropertyAccessValidator {
  constructor(private readonly agentService: AgentService) {}

  public async authorizePropertyAccess(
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
        property: {
          uuid: where.uuid,
        },
      },
      user,
    );
    query.filterByActive().filterByAgent(user.entity);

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
        property: {
          uuid: where.uuid,
        },
      },
      user,
    );

    query.filterByActive().filterByAgent({ uuid: agency.uuid });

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
      return await this.agentService.getAgency(['uuid'], user, prisma);
    }

    return user.entity;
  }
}
