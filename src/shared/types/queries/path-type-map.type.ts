import { City } from '@/api/cities/models';
import { Entity } from '@/api/entities/models';
import { Offer } from '@/api/offers/models';
import { Profession } from '@/api/professions/models';
import { PropertyDetail } from '@/api/property-details/models';

export type PathTypeMap = {
  createdBy: Entity;
  entity: Entity;
  entityOf: Entity;
  owner: Entity;
  offers: Offer;
  'property.city': City;
  'entity.profession': Profession;
  'property.details': PropertyDetail;
  'entity.createdBy': Entity;
};
