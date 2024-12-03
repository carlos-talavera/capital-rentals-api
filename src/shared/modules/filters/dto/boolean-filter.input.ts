import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class BooleanFilter {
  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  eq?: boolean;

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  not?: boolean;
}
