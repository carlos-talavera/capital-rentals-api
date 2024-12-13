import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class PropertyCreateOneWithoutTransactionsInput {
  @Field(() => PropertyWhereUniqueInput)
  connect: PropertyWhereUniqueInput;
}
