import { ArgsType, Field } from '@nestjs/graphql';
import { PropertyOwnerWhereUniqueInput } from './';

@ArgsType()
export class PropertyOwnerArgs {
  @Field(() => PropertyOwnerWhereUniqueInput)
  where: PropertyOwnerWhereUniqueInput;
}
