import { EntityCreateOneWithoutPropertiesInput } from '@/api/entities/dto';
import { PropertyCreateWithoutOwnerInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class PropertyCreateInput extends PropertyCreateWithoutOwnerInput {
  @Field(() => EntityCreateOneWithoutPropertiesInput)
  owner: EntityCreateOneWithoutPropertiesInput;
}
