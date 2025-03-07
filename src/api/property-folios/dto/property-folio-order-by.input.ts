import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyFolioOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  folio?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  type?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  createdAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  updatedAt?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  deletedAt?: OrderByArg;
}
