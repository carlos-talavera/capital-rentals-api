import { PropertyOwnerWhereUniqueInput } from '@/api/property-owners/dto/property-owner-where-unique.input';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyOwnerCreateOneWithoutPropertiesInput {
  @ValidateNested()
  @Type(() => PropertyOwnerWhereUniqueInput)
  @Field(() => PropertyOwnerWhereUniqueInput)
  connect: PropertyOwnerWhereUniqueInput;
}
