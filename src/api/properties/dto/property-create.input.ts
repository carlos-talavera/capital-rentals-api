import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneWithoutPropertiesInput } from 'src/api/entities/dto';
import { PropertyCreateWithoutOwnerInput } from './';

@InputType()
export class PropertyCreateInput extends PropertyCreateWithoutOwnerInput {
  @Field(() => EntityCreateOneWithoutPropertiesInput)
  owner: EntityCreateOneWithoutPropertiesInput;
}
