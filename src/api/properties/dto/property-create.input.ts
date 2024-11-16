import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutPropertiesInput } from 'src/api/entities/dto';
import { PropertyCreateNestedManyWithoutOwnerInput } from './';

@InputType()
export class PropertyCreateInput extends PropertyCreateNestedManyWithoutOwnerInput {
  @Field(() => EntityCreateNestedOneWithoutPropertiesInput)
  owner: EntityCreateNestedOneWithoutPropertiesInput;
}
