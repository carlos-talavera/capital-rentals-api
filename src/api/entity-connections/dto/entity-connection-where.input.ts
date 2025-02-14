import { EntityWhereInput } from '@/api/entities/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { ConnectionType, InviteStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class EntityConnectionWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EntityConnectionWhereInput)
  @Field(() => [EntityConnectionWhereInput], { nullable: true })
  AND?: EntityConnectionWhereInput[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => EntityConnectionWhereInput)
  @Field(() => [EntityConnectionWhereInput], { nullable: true })
  OR?: EntityConnectionWhereInput[];

  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilter, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => InviteStatus, { nullable: true })
  status?: InviteStatus;

  @IsOptional()
  @Field(() => ConnectionType, { nullable: true })
  type?: ConnectionType;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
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
