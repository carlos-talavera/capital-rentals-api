import { registerEnumType } from '@nestjs/graphql';

export enum PropertyFurnishing {
  WHITE_GOODS,
  FULL,
  NONE,
}

registerEnumType(PropertyFurnishing, {
  name: 'PropertyFurnishing',
});

export enum PropertyType {
  HOUSE,
  APARTMENT,
}

registerEnumType(PropertyType, {
  name: 'PropertyType',
});

export enum TransactionType {
  RENT,
  SALE,
}

registerEnumType(TransactionType, {
  name: 'TransactionType',
});

export enum TransactionStatus {
  IN_PROGRESS,
  CANCELLED,
  CLOSED,
}

registerEnumType(TransactionStatus, {
  name: 'TransactionStatus',
});

export enum Currency {
  USD,
  CRC,
}

registerEnumType(Currency, {
  name: 'Currency',
});

export enum OfferStatus {
  IN_PROGRESS,
  CANCELLED,
  CLOSED,
}

registerEnumType(OfferStatus, {
  name: 'OfferStatus',
});

export enum ParticipantStatus {
  PENDING,
  ACCEPTED,
  REQUESTED,
}

registerEnumType(ParticipantStatus, {
  name: 'ParticipantStatus',
});

export enum ParticipantAccessLevel {
  FULL,
}

registerEnumType(ParticipantAccessLevel, {
  name: 'ParticipantAccessLevel',
});
