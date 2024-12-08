import { Injectable } from '@nestjs/common';
import { Currency, TransactionType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { convertSelectToFields } from 'src/shared/utils';
import { EntityWhereUniqueInput } from '../entities/dto';
import { Entity } from '../entities/models';
import { EntityConnectionWhereInput } from '../entity-connections/dto';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
import { EntityConnection } from '../entity-connections/models';
import { LeadInterestQuery } from '../lead-interests/lead-interest.query';
import { LeadInterest } from '../lead-interests/models';
import { OfferQuery } from '../offers/offer.query';
import { Transaction } from '../transactions/models';
import { TransactionQuery } from '../transactions/transaction.query';
import { LeadMatchesArgs, LeadMatchWhereInput } from './dto';
import {
  LeadMatch,
  LeadMatchEntity,
  LeadMatchEntitySelect,
  LeadMatchInfo,
  LeadMatchSelect,
} from './models';

interface SharedContext {
  prisma: PrismaTransactionClient;
  user: AuthUser;
}

interface PropertyDetails {
  transactionType: TransactionType;
  cityUuid: string;
  price: number;
  currency: Currency;
}

interface CalculationContext extends SharedContext {
  agencyUuid: string | null;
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
      const sharedContext: SharedContext = {
        prisma,
        user,
      };

      const transaction = await this.getTransaction(
        sharedContext,
        where.transaction.connect.uuid,
      );

      if (!transaction) return [];

      const propertyDetails = await this.getPropertyDetails(
        sharedContext,
        transaction,
      );
      const partnerships = await this.getPartnerships(
        sharedContext,
        where,
        select.entity,
      );

      const calculationContext: CalculationContext = {
        ...sharedContext,
        agencyUuid: where.agency?.connect?.uuid || null,
        propertyDetails,
        partnerships,
      };

      return this.calculateLeadMatches(calculationContext);
    });
  }

  private async getTransaction(
    sharedContext: SharedContext,
    transactionUuid: string,
  ): Promise<Transaction | null> {
    const { prisma, user } = sharedContext;
    const query = new TransactionQuery(
      ['uuid', 'type'],
      { uuid: transactionUuid },
      user,
    );

    query.filterByActive().selectPropertyCity(['uuid']);

    const transaction = await prisma.transaction.findFirst(query.build());

    return transaction;
  }

  private async getPropertyDetails(
    sharedContext: SharedContext,
    transaction: Transaction,
  ): Promise<PropertyDetails> {
    const { prisma, user } = sharedContext;
    const query = new OfferQuery(
      ['amount', 'currency'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );
    query.filterByPropertyOwnerType().sortByLatest();

    const latestOffer = await prisma.offer.findFirst(query.build());

    return {
      transactionType: transaction.type,
      cityUuid: transaction.property.city.uuid,
      price: latestOffer.amount,
      currency: latestOffer.currency,
    };
  }

  async getPartnerships(
    sharedContext: SharedContext,
    where: LeadMatchWhereInput,
    entitySelect: LeadMatchEntitySelect,
  ): Promise<Entity[]> {
    const { prisma, user } = sharedContext;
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

  private async calculateLeadMatches(
    context: CalculationContext,
  ): Promise<LeadMatch[]> {
    const [partnershipLeadMatches, ownLeadMatches] = await Promise.all([
      this.getPartnershipLeadMatches(context),
      this.getOwnLeadMatches(context),
    ]);

    const leadMatches = [...partnershipLeadMatches, ...ownLeadMatches].filter(
      (rec) => rec !== null,
    );

    return this.sortLeadMatches(leadMatches);
  }

  private async getPartnershipLeadMatches(
    context: CalculationContext,
  ): Promise<LeadMatch[]> {
    const { partnerships } = context;
    const leadMatchesPromises = partnerships.map((partnership) =>
      this.getPartnershipLeadMatch(context, partnership),
    );

    return Promise.all(leadMatchesPromises);
  }

  private async getPartnershipLeadMatch(
    context: CalculationContext,
    partnership: Entity,
  ): Promise<LeadMatch | null> {
    const leads = await this.getLeadsForPartnership(context, partnership);
    return leads.length > 0 ? this.createLeadMatch(partnership, leads) : null;
  }

  private async getLeadsForPartnership(
    context: CalculationContext,
    partnership: Entity,
  ): Promise<LeadMatchInfo[]> {
    const interests = await this.findLeadInterests(context, {
      uuid: partnership.uuid,
    });
    return this.extractLeadsFromInterests(interests);
  }

  private async getOwnLeadMatches(
    context: CalculationContext,
  ): Promise<LeadMatch[]> {
    const ownLeads = await this.getOwnLeads(context);

    if (ownLeads.length > 0) {
      return [this.createLeadMatch(null, ownLeads)];
    }

    return [];
  }

  private async getOwnLeads(
    context: CalculationContext,
  ): Promise<LeadMatchInfo[]> {
    const createdByUuid = context.agencyUuid || context.user.entity.uuid;
    const interests = await this.findLeadInterests(context, {
      uuid: createdByUuid,
    });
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
    context: CalculationContext,
    whereCreatedBy: EntityWhereUniqueInput,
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
    this.buildBaseLeadMatchesQuery(query, whereCreatedBy, propertyDetails);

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

  private buildBaseLeadMatchesQuery(
    query: LeadInterestQuery,
    whereCreatedBy: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
  ): void {
    query
      .selectLead(['firstName', 'lastName'])
      .selectLeadProfession(['name'])
      .filterByLeadCreatedBy(whereCreatedBy)
      .filterByCity({ uuid: propertyDetails.cityUuid })
      .filterByMinBudgetLessThanOrEqualTo(propertyDetails.price)
      .filterByMaxBudgetGreaterThanOrEqualTo(propertyDetails.price)
      .filterByBudgetCurrency(propertyDetails.currency)
      .filterByDeal(propertyDetails.transactionType);
  }

  private createLeadMatch(
    entity: LeadMatchEntity,
    leads: LeadMatchInfo[],
  ): LeadMatch {
    return { entity, leads };
  }
}
