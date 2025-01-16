import { StringFilterOrStringScalar } from '@/shared/modules';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import {
  DateTimeFilter,
  NumberFilter,
  StringFilter,
} from 'src/shared/modules/filters/dto';

@InputType()
export class ProfessionWhereInput {
  @IsOptional()
  @Field(() => NumberFilter, { nullable: true })
  id?: NumberFilter | number;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  uuid?: StringFilter | string;

  @IsOptional()
  @Field(() => StringFilterOrStringScalar, { nullable: true })
  name?: StringFilter | string;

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
