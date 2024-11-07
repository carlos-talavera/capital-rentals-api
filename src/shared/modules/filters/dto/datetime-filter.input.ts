import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class DateTimeFilter {
  @Field({ nullable: true })
  eq?: Date;

  @Field({ nullable: true })
  gte?: Date;

  @Field({ nullable: true })
  lte?: Date;

  @Field({ nullable: true })
  gt?: Date;

  @Field({ nullable: true })
  lt?: Date;

  @Field({ nullable: true })
  not?: Date;
}
