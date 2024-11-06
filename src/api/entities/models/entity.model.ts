import { Field, GraphQLISODateTime, Int, ObjectType } from '@nestjs/graphql';
import { LeadInterest } from 'src/api/lead-interests/models';
import { Profession } from 'src/api/professions/models';
import { Property } from 'src/api/properties/models';
import { User } from 'src/api/users/models';

@ObjectType()
export class Entity {
  @Field(() => Int)
  id?: number;

  @Field()
  uuid?: string;

  @Field()
  firstName?: string;

  @Field()
  lastName?: string;

  @Field()
  email?: string;

  @Field()
  phone?: string;

  @Field(() => User)
  agent?: User;

  @Field(() => Profession)
  profession?: Profession;

  @Field(() => [LeadInterest])
  interests?: LeadInterest[];

  @Field(() => [Property])
  properties?: Property[];

  @Field(() => GraphQLISODateTime)
  createdAt?: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt?: Date;

  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
