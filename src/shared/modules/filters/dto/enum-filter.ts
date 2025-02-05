import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class EnumFilter<T> {
  @IsOptional()
  @Field(() => String, { nullable: true })
  equals?: T;

  @IsOptional()
  @Field(() => [String], { nullable: true })
  in?: T[];

  @IsOptional()
  @Field(() => [String], { nullable: true })
  notIn?: T[];

  @IsOptional()
  @Field(() => String, { nullable: true })
  not?: T;
}
