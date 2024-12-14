import { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class PropertyOwnerArgs {
  @ValidateNested()
  @Type(() => PropertyOwnerWhereUniqueInput)
  @Field(() => PropertyOwnerWhereUniqueInput)
  where: PropertyOwnerWhereUniqueInput;
}
