import { Field, GraphQLISODateTime, InputType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';
import { EntityWhereInput } from 'src/api/entities/dto';
import { PropertyWhereInput } from 'src/api/properties/dto';
import { NumberFilter } from 'src/shared/modules';

@InputType()
export class PropertyAccessWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => InviteStatus, { nullable: true })
  status?: InviteStatus;

  @IsOptional()
  @Field(() => PropertyWhereInput, { nullable: true })
  property?: PropertyWhereInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  agent?: EntityWhereInput;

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
