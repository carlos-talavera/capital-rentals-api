import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class BooleanFilter {
  @Field({ nullable: true })
  eq?: boolean;

  @Field({ nullable: true })
  not?: boolean;
}
