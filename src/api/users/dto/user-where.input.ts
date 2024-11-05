import { Field, GraphQLISODateTime, InputType, Int } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class UserWhereInput {
  @IsOptional()
  @Field(() => Int, { nullable: true })
  id?: number;

  @IsOptional()
  @Field({ nullable: true })
  uuid?: string;

  @IsOptional()
  @Field({ nullable: true })
  username?: string;

  @IsOptional()
  @Field({ nullable: true })
  email?: string;

  @IsOptional()
  @Field({ nullable: true })
  isVerified?: boolean;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  createdAt?: Date;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  updatedAt?: Date;

  @IsOptional()
  @Field(() => GraphQLISODateTime, { nullable: true })
  deletedAt?: Date;
}
