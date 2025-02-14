import { EntityWhereInput } from '@/api/entities/dto';
import { DateTimeFilter, NumberFilter, StringFilter } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { InviteStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class ProcessedConnectionWhereInput {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProcessedConnectionWhereInput)
  @Field(() => [ProcessedConnectionWhereInput], { nullable: true })
  AND?: ProcessedConnectionWhereInput[];

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProcessedConnectionWhereInput)
  @Field(() => [ProcessedConnectionWhereInput], { nullable: true })
  OR?: ProcessedConnectionWhereInput[];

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
  @ValidateNested()
  @Type(() => EntityWhereInput)
  @Field(() => EntityWhereInput, { nullable: true })
  entity?: EntityWhereInput;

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
