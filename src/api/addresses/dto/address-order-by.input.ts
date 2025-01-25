import { OrderByArg } from '@/shared/utils';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class AddressOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  street?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  streetNumber?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  unitNumber?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  neighborhood?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  zipCode?: OrderByArg;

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
