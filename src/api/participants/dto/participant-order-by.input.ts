import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { EntityOrderByInput } from 'src/api/entities/dto';
import { OrderByArg } from 'src/shared/utils';

@InputType()
export class ParticipantOrderByInput {
  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  id?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  uuid?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  accessLevel?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  feePercentage?: OrderByArg;

  @IsOptional()
  @Field(() => OrderByArg, { nullable: true })
  status?: OrderByArg;

  @IsOptional()
  @Field(() => EntityOrderByInput, { nullable: true })
  entity?: EntityOrderByInput;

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
