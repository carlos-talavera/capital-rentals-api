import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
  StringFilterOrStringScalar,
} from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyMediaWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  url?: StringFilter | string;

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
