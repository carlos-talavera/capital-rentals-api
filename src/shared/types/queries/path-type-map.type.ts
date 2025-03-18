import type { Address } from '@/api/addresses/models';
import type { City } from '@/api/cities/models';
import type { Entity } from '@/api/entities/models';
import type { Offer } from '@/api/offers/models';
import type { Profession } from '@/api/professions/models';
import type { PropertyDetail } from '@/api/property-details/models';
import type { PropertyOwner } from '@/api/property-owners/models';
import type { Transaction } from '@/api/transactions/models';

export type PathTypeMap = {
  createdBy: Entity;
  entity: Entity;
  entityOf: Entity;
  owner: Entity;
  offers: Offer;
  'property.details.address.city': City;
  'entity.profession': Profession;
  'property.details': PropertyDetail;
  'entity.createdBy': Entity;
  interestDetails: PropertyDetail;
  address: Address;
  transactions: Transaction;
  'property.owner': PropertyOwner;
};
