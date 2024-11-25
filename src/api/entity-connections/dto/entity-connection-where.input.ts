import { Field, InputType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { IsOptional } from 'class-validator';
import {
  DateTimeFilter,
  NumberFilter,
} from 'src/shared/modules/filters/common/dto';

@InputType()
export class EntityConnectionWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter;

  @IsOptional()
  @Field(() => String, { nullable: true })
  uuid?: string;

  @IsOptional()
  @Field(() => InviteStatus, { nullable: true })
  status?: InviteStatus;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  createdAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  updatedAt?: DateTimeFilter;

  @IsOptional()
  @Field(() => DateTimeFilter, { nullable: true })
  deletedAt?: DateTimeFilter;
}
