import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class StringFilter {
  @IsOptional()
  @Field(() => String, { nullable: true })
  equals?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  not?: string;

  @IsOptional()
  @Field(() => [String], { nullable: true })
  in?: string[];

  @IsOptional()
  @Field(() => [String], { nullable: true })
  notIn?: string[];

  @IsOptional()
  @Field(() => String, { nullable: true })
  contains?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  startsWith?: string;

  @IsOptional()
  @Field(() => String, { nullable: true })
  endsWith?: string;
}
