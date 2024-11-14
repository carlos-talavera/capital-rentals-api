import { registerEnumType } from '@nestjs/graphql';
import {
  Currency,
  EntityType,
  OfferStatus,
  ParticipantAccessLevel,
  ParticipantStatus,
  PropertyFurnishing,
  PropertyType,
  TransactionStatus,
  TransactionType,
} from '@prisma/client';
import { OrderByArg } from 'src/shared/utils';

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

  registerEnumType(OrderByArg, {
    name: 'OrderByArg',
  });
}

export { registerGraphQLEnums };
