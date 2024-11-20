import { Field, InputType } from '@nestjs/graphql';
import {
  EntityCreateInput,
  EntityCreateNestedOneWithoutAccessesInput,
} from 'src/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';
import { PropertyCreateWithoutOwnerInput } from 'src/api/properties/dto';

@InputType()
export class PropertyOwnerCreateInput extends EntityCreateInput {
  @Field(() => EntityCreateNestedOneWithoutAccessesInput)
  agent: EntityCreateNestedOneWithoutAccessesInput;

  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => PropertyCreateWithoutOwnerInput)
  property: PropertyCreateWithoutOwnerInput;
}
