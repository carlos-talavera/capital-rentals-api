import { EntityWhereInput } from '@/api/entities/dto';
import { PropertyWhereInput } from '@/api/properties/dto';
import { NumberFilter } from '@/shared/modules';
import { Field, GraphQLISODateTime, InputType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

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
  @ValidateNested()
  @Type(() => PropertyWhereInput)
  @Field(() => PropertyWhereInput, { nullable: true })
  property?: PropertyWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityWhereInput)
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
