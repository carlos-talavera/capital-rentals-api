import { OrderByArg } from '@/shared/utils';
import { registerEnumType } from '@nestjs/graphql';
import {
  Action,
  ConnectionType,
  Currency,
  EntityInterestStatus,
  EntityType,
  InviteStatus,
  Language,
  ModelType,
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  PropertyFurnishing,
  PropertyPurpose,
  PropertyType,
  TransactionStatus,
  TransactionType,
} from '@prisma/client';

function registerGraphQLEnums() {
  registerEnumType(PropertyFurnishing, {
    name: 'PropertyFurnishing',
  });

  registerEnumType(PropertyType, {
    name: 'PropertyType',
  });

  registerEnumType(TransactionType, {
    name: 'TransactionType',
  });

  registerEnumType(TransactionStatus, {
    name: 'TransactionStatus',
  });

  registerEnumType(Currency, {
    name: 'Currency',
  });

  registerEnumType(OfferStatus, {
    name: 'OfferStatus',
  });

  registerEnumType(ParticipantStatus, {
    name: 'ParticipantStatus',
  });

  registerEnumType(ParticipantAccessLevel, {
    name: 'ParticipantAccessLevel',
  });

  registerEnumType(EntityType, {
    name: 'EntityType',
  });

  registerEnumType(InviteStatus, {
    name: 'InviteStatus',
  });

  registerEnumType(ConnectionType, {
    name: 'ConnectionType',
  });

  registerEnumType(EntityInterestStatus, {
    name: 'EntityInterestStatus',
  });

  registerEnumType(ModelType, {
    name: 'ModelType',
  });

  registerEnumType(Action, {
    name: 'Action',
  });

  registerEnumType(Language, {
    name: 'Language',
  });

  registerEnumType(PropertyPurpose, {
    name: 'PropertyPurpose',
  });

  registerEnumType(OrderByArg, {
    name: 'OrderByArg',
  });
}

export { registerGraphQLEnums };
