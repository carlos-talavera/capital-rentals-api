import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyCreateOneWithoutTransactionsInput {
  @ValidateNested()
  @Type(() => PropertyWhereUniqueInput)
  @Field(() => PropertyWhereUniqueInput)
  connect: PropertyWhereUniqueInput;
}
