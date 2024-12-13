import { EntityConnectionWhereInput } from '@/api/entity-connections/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class EntityConnectionListRelationFilter {
  @IsOptional()
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  every?: EntityConnectionWhereInput;

  @IsOptional()
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  some?: EntityConnectionWhereInput;

  @IsOptional()
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  none?: EntityConnectionWhereInput;
}
