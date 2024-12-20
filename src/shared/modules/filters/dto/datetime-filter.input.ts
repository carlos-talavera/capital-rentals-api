import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class DateTimeFilter {
  @IsOptional()
  @Field(() => Date, { nullable: true })
  equals?: Date;

  @IsOptional()
  @Field(() => Date, { nullable: true })
  gte?: Date;

  @IsOptional()
  @Field(() => Date, { nullable: true })
  lte?: Date;

  @IsOptional()
  @Field(() => Date, { nullable: true })
  gt?: Date;

  @IsOptional()
  @Field(() => Date, { nullable: true })
  lt?: Date;

  @IsOptional()
  @Field(() => Date, { nullable: true })
  not?: Date;
}
