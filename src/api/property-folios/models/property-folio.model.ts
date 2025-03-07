import { Property } from '@/api/properties/models';
import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { PropertyFolioType } from '@prisma/client';

@ObjectType()
export class PropertyFolio {
  @Field(() => Int)
  id?: number;

  @Field(() => String)
  uuid?: string;

  @Field(() => String)
  folio?: string;

  @Field(() => PropertyFolioType)
  type?: PropertyFolioType;

  @Field(() => Property)
  property?: Property;

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
