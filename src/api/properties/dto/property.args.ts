import { ArgsType, Field } from '@nestjs/graphql';
import { PropertyWhereUniqueInput } from './';

@ArgsType()
export class PropertyArgs {
  @Field(() => PropertyWhereUniqueInput)
  where: PropertyWhereUniqueInput;
}
