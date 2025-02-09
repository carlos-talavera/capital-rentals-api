import { Address } from '@/api/addresses/models';
import { ResidentialPropertyDetail } from '@/api/residential-property-details/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class PropertyDetail {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Int, { nullable: true })
  lotSquareMeters?: number;

  @Field(() => Int, { nullable: true })
  constructionSquareMeters?: number;

  @Field(() => Int, { nullable: true })
  parkingSquareMeters?: number;

  @Field(() => Address, { nullable: true })
  address?: Address;

  @Field(() => ResidentialPropertyDetail, { nullable: true })
  residentialDetails?: ResidentialPropertyDetail;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
