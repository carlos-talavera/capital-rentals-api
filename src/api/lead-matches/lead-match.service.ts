import { Injectable } from '@nestjs/common';
import { Currency, TransactionType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { convertSelectToFields } from 'src/shared/utils';
import {
  Entity,
  LeadMatchEntity,
  LeadMatchEntitySelect,
} from '../entities/models';
import { EntityConnectionWhereInput } from '../entity-connections/dto';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
import { EntityConnection } from '../entity-connections/models';
import { LeadInterestQuery } from '../lead-interests/lead-interest.query';
import { LeadInterest } from '../lead-interests/models';
import { LeadMatchInfo } from '../leads/models';
import { OfferQuery } from '../offers/offer.query';
import { Transaction } from '../transactions/models';
import { TransactionQuery } from '../transactions/transaction.query';
import { LeadMatchesArgs, LeadMatchWhereInput } from './dto';
import { LeadMatch, LeadMatchSelect } from './models';

interface SharedContext {
  prisma: PrismaTransactionClient;
  user: AuthUser;
}

interface TransactionContext extends SharedContext {
  transactionUuid: string;
}

interface PropertyDetails {
  transactionType: TransactionType;
  cityId: number;
  price: number;
  currency: Currency;
}

interface PropertyDetailsContext extends SharedContext {
  transaction: Transaction;
}

interface PartnershipContext extends SharedContext {
  where: LeadMatchWhereInput;
  entitySelect: LeadMatchEntitySelect;
}

interface LeadFinderContext extends SharedContext {
  propertyDetails: PropertyDetails;
}

interface CalculationContext extends SharedContext {
  agencyUuid: string;
  propertyDetails: PropertyDetails;
  partnerships: Entity[];
}

@Injectable()
export class LeadMatchService {
  constructor(private prismaService: PrismaService) {}

  async generateLeadMatches(
    { where }: LeadMatchesArgs,
    { select }: LeadMatchSelect,
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    return this.prismaService.$transaction(async (prisma) => {
      const sharedContext: SharedContext = this.buildSharedContext(
        prisma,
        user,
      );

      const transactionContext: TransactionContext = {
        ...sharedContext,
        transactionUuid: where.transaction.connect.uuid,
      };

      const transaction = await this.getTransaction(transactionContext);

      if (!transaction) return [];

      const propertyDetailsContext: PropertyDetailsContext = {
        ...sharedContext,
        transaction,
      };

      const propertyDetails = await this.getPropertyDetails(
        propertyDetailsContext,
      );

      const partnershipContext: PartnershipContext = {
        ...sharedContext,
        where,
        entitySelect: select.entity,
      };
      const partnerships = await this.getPartnerships(partnershipContext);

      const calculationContext: CalculationContext = {
        ...sharedContext,
        agencyUuid: where.agency?.connect?.uuid || null,
        propertyDetails,
        partnerships,
      };

      return this.calculate(calculationContext);
    });
  }

  private buildSharedContext(
    prisma: PrismaTransactionClient,
    user: AuthUser,
  ): SharedContext {
    return { prisma, user };
  }

  private async getTransaction(
    context: TransactionContext,
  ): Promise<Transaction | null> {
    const { prisma, user, transactionUuid } = context;
    const query = new TransactionQuery(
      ['uuid', 'type'],
      { uuid: transactionUuid },
      user,
    );

    query.filterByActive().selectPropertyCity(['id']);

    const transaction = await prisma.transaction.findFirst(query.build());

    return transaction;
  }

  private async getPropertyDetails(
    context: PropertyDetailsContext,
  ): Promise<PropertyDetails> {
    const { prisma, transaction, user } = context;
    const query = new OfferQuery(
      ['amount', 'currency'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );
    query.filterByPropertyOwnerType().sortByLatest();

    const latestOffer = await prisma.offer.findFirst(query.build());

    return {
      transactionType: transaction.type,
      cityId: transaction.property.city.id,
      price: latestOffer.amount,
      currency: latestOffer.currency,
    };
  }

  async getPartnerships(context: PartnershipContext): Promise<Entity[]> {
    const { prisma, where, entitySelect, user } = context;
    this.ensureUuidInSelect(entitySelect.select);

    const selectFields = convertSelectToFields(entitySelect.select);

    const query = this.buildEntityConnectionQuery(where, user, selectFields);
    const connections = await prisma.entityConnection.findMany(query.build());

    return this.extractEntitiesFromConnections(connections, user);
  }

  private ensureUuidInSelect(select: LeadMatchEntitySelect['select']): void {
    if (!select.uuid) {
      select.uuid = true;
    }
  }

  private buildEntityConnectionQuery(
    leadMatchWhere: LeadMatchWhereInput,
    user: AuthUser,
    selectFields: (keyof LeadMatchEntitySelect['select'])[],
  ): EntityConnectionQuery {
    const entityConnectionWhere: EntityConnectionWhereInput = {};

    if (leadMatchWhere.agency) {
      entityConnectionWhere.agency = leadMatchWhere.agency;
    }

    const query = new EntityConnectionQuery([], entityConnectionWhere, user);

    query
      .selectEntity(selectFields)
      .selectEntityOf(selectFields)
      .filterByActive()
      .filterByPartnership();

    return query;
  }

  private extractEntitiesFromConnections(
    connections: EntityConnection[],
    user: AuthUser,
  ): Entity[] {
    return connections.map((connection) =>
      connection.entity.uuid === user.entity.uuid
        ? connection.entityOf
        : connection.entity,
    );
  }

  private async calculate(context: CalculationContext): Promise<LeadMatch[]> {
    const partnershipLeadMatches =
      await this.getPartnershipLeadMatches(context);
    const ownLeadMatches = await this.getOwnLeadMatches(context);

    const leadMatches = [...partnershipLeadMatches, ...ownLeadMatches].filter(
      (rec) => rec !== null,
    );

    const sortedLeadMatches = this.sortLeadMatches(leadMatches);

    return sortedLeadMatches;
  }

  private async getPartnershipLeadMatches(
    context: CalculationContext,
  ): Promise<LeadMatch[]> {
    const { partnerships } = context;
    const leadMatchesPromises = partnerships.map((partnership) =>
      this.getPartnershipLeadMatch(partnership, context),
    );

    return await Promise.all(leadMatchesPromises);
  }

  private async getPartnershipLeadMatch(
    partnership: Entity,
    context: CalculationContext,
  ): Promise<LeadMatch | null> {
    const leads = await this.getLeadsForPartnership(partnership, context);
    return leads.length > 0 ? this.buildLeadMatch(partnership, leads) : null;
  }

  private async getLeadsForPartnership(
    partnership: Entity,
    context: CalculationContext,
  ): Promise<LeadMatchInfo[]> {
    const leadFinderContext: LeadFinderContext = {
      prisma: context.prisma,
      user: context.user,
      propertyDetails: context.propertyDetails,
    };

    const interests = await this.findLeadInterests(
      leadFinderContext,
      partnership.uuid,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private async getOwnLeadMatches(
    context: CalculationContext,
  ): Promise<LeadMatch[]> {
    const ownLeads = await this.getOwnLeads(context);

    if (ownLeads.length > 0) {
      return [this.buildLeadMatch(null, ownLeads)];
    }

    return [];
  }

  private async getOwnLeads(
    context: CalculationContext,
  ): Promise<LeadMatchInfo[]> {
    const leadFinderContext: LeadFinderContext = {
      prisma: context.prisma,
      user: context.user,
      propertyDetails: context.propertyDetails,
    };

    let createdByUuid = context.user.entity.uuid;

    if (context.agencyUuid) {
      createdByUuid = context.agencyUuid;
    }

    const interests = await this.findLeadInterests(
      leadFinderContext,
      createdByUuid,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private sortLeadMatches(leadMatches: LeadMatch[]): LeadMatch[] {
    return leadMatches.toSorted((a, b) => {
      if (a.entity === null && b.entity !== null) {
        return -1;
      }
      if (a.entity !== null && b.entity === null) {
        return 1;
      }
      return 0;
    });
  }

  private async findLeadInterests(
    context: LeadFinderContext,
    createdByUuid: string,
  ): Promise<LeadInterest[]> {
    const { prisma, user, propertyDetails } = context;

    const query = new LeadInterestQuery(
      [],
      {
        deletedAt: null,
      },
      user,
      { bypassDefaultFilters: true },
    );

    query.filterByActive();

    this.buildBaseLeadMatchsQuery(query, createdByUuid, propertyDetails);

    return prisma.entityInterest.findMany(query.build());
  }

  private extractLeadsFromInterests(
    interests: LeadInterest[],
  ): LeadMatchInfo[] {
    return interests.map((interest) => ({
      name: `${interest.entity.firstName} ${interest.entity.lastName}`,
      profession: interest.entity.profession.name,
    }));
  }

  private buildBaseLeadMatchsQuery(
    query: LeadInterestQuery,
    createdByUuid: string,
    propertyDetails: PropertyDetails,
  ): void {
    query
      .selectLead(['firstName', 'lastName'])
      .selectLeadProfession(['name'])
      .filterByLeadCreatedBy(createdByUuid)
      .filterByCity(propertyDetails.cityId)
      .filterByMinBudgetLessThanOrEqualTo(propertyDetails.price)
      .filterByMaxBudgetGreaterThanOrEqualTo(propertyDetails.price)
      .filterByBudgetCurrency(propertyDetails.currency)
      .filterByDeal(propertyDetails.transactionType);
  }

  private buildLeadMatch(
    entity: LeadMatchEntity,
    leads: LeadMatchInfo[],
  ): LeadMatch {
    return { entity, leads };
  }
}
