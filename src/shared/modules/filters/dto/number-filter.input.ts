import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class NumberFilter {
  @IsOptional()
  @Field(() => Number, { nullable: true })
  equals?: number;

  @IsOptional()
  @Field(() => Number, { nullable: true })
  gte?: number;

  @IsOptional()
  @Field(() => Number, { nullable: true })
  lte?: number;

  @IsOptional()
  @Field(() => Number, { nullable: true })
  gt?: number;

  @IsOptional()
  @Field(() => Number, { nullable: true })
  lt?: number;

  @IsOptional()
  @Field(() => Number, { nullable: true })
  not?: number;

  @IsOptional()
  @Field(() => [Number], { nullable: true })
  in?: number[];
}
