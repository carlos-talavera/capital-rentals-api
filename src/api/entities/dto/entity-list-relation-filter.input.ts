import { EntityWhereInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class EntityListRelationFilter {
  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  every?: EntityWhereInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  some?: EntityWhereInput;

  @IsOptional()
  @Field(() => EntityWhereInput, { nullable: true })
  none?: EntityWhereInput;
}
