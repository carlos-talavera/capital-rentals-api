import { Injectable } from '@nestjs/common';
import { Currency, TransactionType } from '@prisma/client';
import { AuthUser } from 'src/shared/auth/models';
import { PrismaService } from 'src/shared/modules';
import { PrismaTransactionClient } from 'src/shared/types';
import { convertSelectToFields } from 'src/shared/utils';
import { CityWhereUniqueInput } from '../cities/dto';
import { EntityWhereUniqueInput } from '../entities/dto';
import { Entity } from '../entities/models';
import { EntityConnectionWhereInput } from '../entity-connections/dto';
import { EntityConnectionQuery } from '../entity-connections/entity-connection.query';
import { EntityConnection } from '../entity-connections/models';
import { LeadInterestQuery } from '../lead-interests/lead-interest.query';
import { LeadInterest } from '../lead-interests/models';
import { OfferQuery } from '../offers/offer.query';
import { TransactionWhereUniqueInput } from '../transactions/dto';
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
interface PropertyDetails {
  transactionType: TransactionType;
  city: CityWhereUniqueInput;
  price: number;
  currency: Currency;
}

@Injectable()
export class LeadMatchService {
  constructor(private readonly prismaService: PrismaService) {}

  public async generateLeadMatches(
    { where }: LeadMatchesArgs,
    { select }: LeadMatchSelect,
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    return this.prismaService.$transaction(async (prisma) => {
      const transaction = await this.getTransaction(
        prisma,
        where.transaction.connect,
        user,
      );

      if (!transaction) return [];

      const propertyDetails = await this.getPropertyDetails(
        prisma,
        transaction,
        user,
      );

      const partnerships = await this.getPartnerships(
        prisma,
        where,
        select.entity,
        user,
      );

      return this.computeLeadMatches(
        prisma,
        where,
        propertyDetails,
        partnerships,
        user,
      );
    });
  }

  private async getTransaction(
    prisma: PrismaTransactionClient,
    transactionWhere: TransactionWhereUniqueInput,
    user: AuthUser,
  ): Promise<Transaction> {
    const query = new TransactionQuery(
      ['uuid', 'type'],
      { uuid: transactionWhere.uuid },
      user,
    );

    query.filterByActive().selectPropertyCity(['uuid']);

    return prisma.transaction.findFirst(query.build());
  }

  private async getPropertyDetails(
    prisma: PrismaTransactionClient,
    transaction: Transaction,
    user: AuthUser,
  ): Promise<PropertyDetails> {
    const query = new OfferQuery(
      ['amount', 'currency'],
      { transaction: { uuid: transaction.uuid } },
      user,
    );
    query.filterByPropertyOwnerType().sortByLatest();

    const latestOffer = await prisma.offer.findFirst(query.build());

    return {
      transactionType: transaction.type,
      city: { uuid: transaction.property.city.uuid },
      price: latestOffer.amount,
      currency: latestOffer.currency,
    };
  }

  private async getPartnerships(
    prisma: PrismaTransactionClient,
    where: LeadMatchWhereInput,
    entitySelect: LeadMatchEntitySelect,
    user: AuthUser,
  ): Promise<Entity[]> {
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

    if (leadMatchWhere.agency)
      entityConnectionWhere.agency = leadMatchWhere.agency;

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

  private async computeLeadMatches(
    prisma: PrismaTransactionClient,
    where: LeadMatchWhereInput,
    propertyDetails: PropertyDetails,
    partnerships: Entity[],
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    const [partnershipLeadMatches, ownLeadMatches] = await Promise.all([
      this.getPartnershipLeadMatches(
        prisma,
        partnerships,
        propertyDetails,
        user,
      ),
      this.getOwnLeadMatches(prisma, where, propertyDetails, user),
    ]);

    return this.mergeAndSortLeadMatches(partnershipLeadMatches, ownLeadMatches);
  }

  private async getPartnershipLeadMatches(
    prisma: PrismaTransactionClient,
    partnerships: Entity[],
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    const leadMatchesPromises = partnerships.map((partnership) =>
      this.getPartnershipLeadMatch(
        prisma,
        { uuid: partnership.uuid },
        propertyDetails,
        user,
      ),
    );

    return Promise.all(leadMatchesPromises);
  }

  private async getPartnershipLeadMatch(
    prisma: PrismaTransactionClient,
    partnershipWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadMatch> {
    const leads = await this.getLeadsForPartnership(
      prisma,
      partnershipWhere,
      propertyDetails,
      user,
    );
    return leads.length > 0
      ? this.createLeadMatch(partnershipWhere, leads)
      : null;
  }

  private async getLeadsForPartnership(
    prisma: PrismaTransactionClient,
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadMatchInfo[]> {
    const interests = await this.findLeadInterests(
      prisma,
      createdByWhere,
      propertyDetails,
      user,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private async getOwnLeadMatches(
    prisma: PrismaTransactionClient,
    where: LeadMatchWhereInput,
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    const ownLeads = await this.getOwnLeads(
      prisma,
      where,
      propertyDetails,
      user,
    );

    if (ownLeads.length > 0) {
      return [this.createLeadMatch(null, ownLeads)];
    }

    return [];
  }

  private async getOwnLeads(
    prisma: PrismaTransactionClient,
    where: LeadMatchWhereInput,
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadMatchInfo[]> {
    const createdByWhere = this.determineCreatedByWhere(where, user);
    const interests = await this.findLeadInterests(
      prisma,
      createdByWhere,
      propertyDetails,
      user,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private determineCreatedByWhere(
    where: LeadMatchWhereInput,
    user: AuthUser,
  ): EntityWhereUniqueInput {
    return where.agency ? where.agency.connect : { uuid: user.entity.uuid };
  }

  private mergeAndSortLeadMatches(
    partnershipLeadMatches: LeadMatch[],
    ownLeadMatches: LeadMatch[],
  ): LeadMatch[] {
    const leadMatches = [...partnershipLeadMatches, ...ownLeadMatches].filter(
      (rec) => rec !== null,
    );

    return this.sortLeadMatches(leadMatches);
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
    prisma: PrismaTransactionClient,
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
    user: AuthUser,
  ): Promise<LeadInterest[]> {
    const query = new LeadInterestQuery(
      [],
      {
        deletedAt: null,
      },
      user,
      { bypassDefaultFilters: true },
    );

    query.filterByActive();
    this.buildBaseLeadMatchesQuery(query, createdByWhere, propertyDetails);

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
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
  ): void {
    query
      .selectLead(['firstName', 'lastName'])
      .selectLeadProfession(['name'])
      .filterByLeadCreatedBy(createdByWhere)
      .filterByCity(propertyDetails.city)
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
