import { OrderByArg } from '@/shared/utils';
import { registerEnumType } from '@nestjs/graphql';
import {
  Action,
  ConnectionType,
  Currency,
  EntityType,
  InviteStatus,
  Language,
  ModelType,
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  PropertyFolioType,
  PropertyMediaType,
  PropertyUse,
  ResidentialPropertyType,
  TransactionStatus,
  TransactionType,
} from '@prisma/client';

function registerGraphQLEnums() {
  registerEnumType(ResidentialPropertyType, {
    name: 'ResidentialPropertyType',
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

  registerEnumType(ModelType, {
    name: 'ModelType',
  });

  registerEnumType(Action, {
    name: 'Action',
  });

  registerEnumType(Language, {
    name: 'Language',
  });

  registerEnumType(PropertyUse, {
    name: 'PropertyUse',
  });

  registerEnumType(PropertyMediaType, {
    name: 'PropertyMediaType',
  });

  registerEnumType(PropertyFolioType, {
    name: 'PropertyFolioType',
  });

  registerEnumType(OrderByArg, {
    name: 'OrderByArg',
  });
}

export { registerGraphQLEnums };
