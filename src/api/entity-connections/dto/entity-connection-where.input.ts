import { AgencyFindOneWithoutEntityConnectionsInput } from '@/api/agencies/dto';
import { EntityWhereInput } from '@/api/entities/dto';
import { DateTimeFilter, NumberFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { ConnectionType, InviteStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class EntityConnectionWhereInput {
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
  @Field(() => ConnectionType, { nullable: true })
  type?: ConnectionType;

  @IsOptional()
  @Field(() => AgencyFindOneWithoutEntityConnectionsInput, { nullable: true })
  agency?: AgencyFindOneWithoutEntityConnectionsInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  entityOf?: EntityWhereInput;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter | Date;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter | Date;
}
