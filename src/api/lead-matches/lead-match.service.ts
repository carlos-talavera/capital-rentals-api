import { CityWhereUniqueInput } from '@/api/cities/dto';
import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { EntityQuery } from '@/api/entities/entity.query';
import { Entity } from '@/api/entities/models';
import { EntityConnectionWhereInput } from '@/api/entity-connections/dto';
import { EntityConnectionQuery } from '@/api/entity-connections/entity-connection.query';
import { EntityConnection } from '@/api/entity-connections/models';
import { LeadInterestQuery } from '@/api/lead-interests/lead-interest.query';
import { LeadInterest } from '@/api/lead-interests/models';
import { LeadMatchesArgs, LeadMatchWhereInput } from '@/api/lead-matches/dto';
import {
  LeadMatch,
  LeadMatchEntity,
  LeadMatchEntitySelect,
  LeadMatchInfo,
  LeadMatchSelect,
} from '@/api/lead-matches/models';
import { OfferQuery } from '@/api/offers/offer.query';
import { ParticipantQuery } from '@/api/participants/participant.query';
import { TransactionWhereUniqueInput } from '@/api/transactions/dto';
import { Transaction } from '@/api/transactions/models';
import { TransactionQuery } from '@/api/transactions/transaction.query';
import { AuthUser } from '@/shared/auth/models';
import { PrismaService } from '@/shared/modules';
import { PrismaTransactionClient } from '@/shared/types';
import { convertSelectToFields } from '@/shared/utils';
import { Injectable } from '@nestjs/common';
import { Currency, TransactionType } from '@prisma/client';
import { isEmpty } from 'lodash';

interface PropertyDetails {
  transactionType: TransactionType;
  city: CityWhereUniqueInput;
  price: number;
  currency: Currency;
}

type LeadMatchContext = [PrismaTransactionClient, AuthUser];

@Injectable()
export class LeadMatchService {
  constructor(private readonly prismaService: PrismaService) {}

  private transaction: TransactionWhereUniqueInput;

  public async findAll(
    { where }: LeadMatchesArgs,
    { select: { entity } }: LeadMatchSelect,
    user: AuthUser,
  ): Promise<LeadMatch[]> {
    return this.prismaService.$transaction(async (prisma) => {
      const transaction = await this.getTransaction(
        prisma,
        where.transaction,
        user,
      );

      if (!transaction) return [];

      this.transaction = where.transaction;

      const context: LeadMatchContext = [prisma, user];

      const property = await this.getPropertyDetails(...context, transaction);

      const agents = await this.getPartnerships(...context, where, entity);

      const [partnershipLeadMatches, ownLeadMatches] = await Promise.all([
        this.getPartnershipLeadMatches(...context, agents, property),
        this.getOwnLeadMatches(...context, where, property),
      ]);

      return this.mergeAndSortLeadMatches(
        partnershipLeadMatches,
        ownLeadMatches,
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

    query.selectPropertyCity(['uuid']);

    return prisma.transaction.findFirst(query.build());
  }

  private async getPropertyDetails(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    transaction: Transaction,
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
      city: { uuid: transaction.property.details.address.city.uuid },
      price: latestOffer.amount,
      currency: latestOffer.currency,
    };
  }

  private async getPartnerships(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    where: LeadMatchWhereInput,
    entitySelect: LeadMatchEntitySelect,
  ): Promise<Entity[]> {
    this.ensureUuidInSelect(entitySelect.select);

    const selectFields = convertSelectToFields(entitySelect.select);

    const query = this.buildEntityConnectionQuery(user, selectFields);
    const connections = await prisma.entityConnection.findMany(query.build());

    return this.extractEntitiesFromConnections(connections, user);
  }

  private ensureUuidInSelect(select: LeadMatchEntitySelect['select']): void {
    if (!select.uuid) {
      select.uuid = true;
    }
  }

  private buildEntityConnectionQuery(
    user: AuthUser,
    selectFields: (keyof LeadMatchEntitySelect['select'])[],
  ): EntityConnectionQuery {
    const entityConnectionWhere: EntityConnectionWhereInput = {};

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

  private async getPartnershipLeadMatches(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    partnerships: Entity[],
    propertyDetails: PropertyDetails,
  ): Promise<LeadMatch[]> {
    const context: LeadMatchContext = [prisma, user];
    const leadMatchesPromises = partnerships.map((partnership) =>
      this.getPartnershipLeadMatch(
        ...context,
        { uuid: partnership.uuid },
        propertyDetails,
      ),
    );

    return Promise.all(leadMatchesPromises);
  }

  private async getPartnershipLeadMatch(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    partnershipWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
  ): Promise<LeadMatch> {
    const context: LeadMatchContext = [prisma, user];

    const participantQuery = new ParticipantQuery(
      ['uuid'],
      {
        entity: { uuid: partnershipWhere.uuid },
        transaction: this.transaction,
      },
      user,
    );

    const isExistingParticipant = await prisma.participant.findFirst(
      participantQuery.build(),
    );

    if (isExistingParticipant) {
      return null;
    }

    const leads = await this.getLeadsForPartnership(
      ...context,
      partnershipWhere,
      propertyDetails,
    );

    if (isEmpty(leads)) return null;

    const partnershipQuery = new EntityQuery(
      ['uuid', 'firstName', 'lastName', 'type', 'avatar'],
      { uuid: partnershipWhere.uuid },
      user,
      { bypassDefaultFilters: true },
    );

    const partnership = await prisma.entity.findFirst(partnershipQuery.build());

    return this.createLeadMatch(partnership, leads);
  }

  private async getLeadsForPartnership(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
  ): Promise<LeadMatchInfo[]> {
    const context: LeadMatchContext = [prisma, user];
    const interests = await this.findLeadInterests(
      ...context,
      createdByWhere,
      propertyDetails,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private async getOwnLeadMatches(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    where: LeadMatchWhereInput,
    propertyDetails: PropertyDetails,
  ): Promise<LeadMatch[]> {
    const context: LeadMatchContext = [prisma, user];
    const ownLeads = await this.getOwnLeads(...context, where, propertyDetails);

    if (ownLeads.length > 0) {
      return [this.createLeadMatch(null, ownLeads)];
    }

    return [];
  }

  private async getOwnLeads(
    prisma: PrismaTransactionClient,
    user: AuthUser,
    where: LeadMatchWhereInput,
    propertyDetails: PropertyDetails,
  ): Promise<LeadMatchInfo[]> {
    const createdByWhere = this.determineCreatedByWhere(user);
    const context: LeadMatchContext = [prisma, user];
    const interests = await this.findLeadInterests(
      ...context,
      createdByWhere,
      propertyDetails,
    );
    return this.extractLeadsFromInterests(interests);
  }

  private determineCreatedByWhere(user: AuthUser): EntityWhereUniqueInput {
    return user.agency ? user.agency : { uuid: user.entity.uuid };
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
    user: AuthUser,
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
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
      uuid: interest.entity.uuid,
      name: `${interest.entity.firstName} ${interest.entity.lastName}`,
      avatar: interest.entity.avatar,
      profession: interest.entity.profession.name,
    }));
  }

  private buildBaseLeadMatchesQuery(
    query: LeadInterestQuery,
    createdByWhere: EntityWhereUniqueInput,
    propertyDetails: PropertyDetails,
  ): void {
    query
      .selectLead(['uuid', 'firstName', 'lastName', 'avatar'])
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
