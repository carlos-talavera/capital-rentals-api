import { City } from 'src/api/cities/models';
import { Entity } from 'src/api/entities/models';
import { Offer } from 'src/api/offers/models';
import { Profession } from 'src/api/professions/models';

export type PathTypeMap = {
  createdBy: Entity;
  entity: Entity;
  entityOf: Entity;
  owner: Entity;
  offers: Offer;
  'property.city': City;
  'entity.profession': Profession;
};
