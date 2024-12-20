import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class BooleanFilter {
  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  equals?: boolean;

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  not?: boolean;
}
