import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class PropertyArgs {
  @Field(() => PropertyWhereUniqueInput)
  where: PropertyWhereUniqueInput;
}
