import { ForbiddenException, Injectable } from '@nestjs/common';
import { EntityType, InviteStatus } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaTransactionClient } from 'src/shared/types';
import { AgencyService } from '../agencies/agency.service';
import { AgentService } from '../agents/agent.service';
import { Entity } from '../entities/models';
import { PropertyAccessQuery } from '../property-accesses/property-access.query';

@Injectable()
export class PropertyAccessService {
  constructor(
    private agencyService: AgencyService,
    private agentService: AgentService,
  ) {}

  async authorizePropertyAccess(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<void> {
    const hasDirectAccess = await this.hasDirectPropertyAccess(
      prisma,
      propertyUuid,
      user,
    );

    if (hasDirectAccess) return;

    const hasAccessThroughAgencyAgents =
      await this.hasPropertyAccessThroughAgencyAgents(
        prisma,
        propertyUuid,
        user,
      );

    if (!hasAccessThroughAgencyAgents) {
      throw new ForbiddenException('You do not have access to this property.');
    }
  }

  private async hasDirectPropertyAccess(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<boolean> {
    const query = new PropertyAccessQuery(['uuid'], {
      uuid: propertyUuid,
      status: InviteStatus.ACCEPTED,
    });
    query.filterByAgentUuid(user.entity.uuid);

    const directAccess = await prisma.propertyAccess.findFirst(query.build());

    return Boolean(directAccess);
  }

  private async hasPropertyAccessThroughAgencyAgents(
    prisma: PrismaTransactionClient,
    propertyUuid: string,
    user: AuthUser,
  ): Promise<boolean> {
    const agencyAgents = await this.getUserAgencyAgents(prisma, user);

    const query = new PropertyAccessQuery(['uuid'], {
      uuid: propertyUuid,
      status: InviteStatus.ACCEPTED,
    });

    query.filterByAgentUuidIn(agencyAgents.map((agent) => agent.uuid));

    const accessThroughAgencyAgents = await prisma.propertyAccess.findFirst(
      query.build(),
    );

    return Boolean(accessThroughAgencyAgents);
  }

  private async getUserAgency(
    prisma: PrismaTransactionClient,
    user: AuthUser,
  ): Promise<Entity> {
    if (user.entity.type === EntityType.AGENT) {
      return await this.agentService.getAgency(prisma, user.entity.uuid);
    }

    return user.entity;
  }

  private async getUserAgencyAgents(
    prisma: PrismaTransactionClient,
    user: AuthUser,
  ): Promise<Entity[]> {
    const agency = await this.getUserAgency(prisma, user);

    const agencyAgents = await this.agencyService.getAgents(
      prisma,
      agency.uuid,
    );

    return agencyAgents;
  }
}
