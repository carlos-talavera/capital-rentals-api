import { EntityConnectionWhereInput } from '@/api/entity-connections/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class EntityConnectionListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionWhereInput)
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  every?: EntityConnectionWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionWhereInput)
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  some?: EntityConnectionWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => EntityConnectionWhereInput)
  @Field(() => EntityConnectionWhereInput, { nullable: true })
  none?: EntityConnectionWhereInput;
}
