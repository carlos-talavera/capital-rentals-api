import { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto';
import { ArgsType, Field } from '@nestjs/graphql';

@ArgsType()
export class PropertyOwnerArgs {
  @Field(() => PropertyOwnerWhereUniqueInput)
  where: PropertyOwnerWhereUniqueInput;
}
