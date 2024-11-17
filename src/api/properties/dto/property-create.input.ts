import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutPropertiesInput } from 'src/api/entities/dto';
import { PropertyCreateWithoutOwnerInput } from './';

@InputType()
export class PropertyCreateInput extends PropertyCreateWithoutOwnerInput {
  @Field(() => EntityCreateNestedOneWithoutPropertiesInput)
  owner: EntityCreateNestedOneWithoutPropertiesInput;
}
