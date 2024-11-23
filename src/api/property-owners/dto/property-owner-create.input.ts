import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';
import { PropertyCreateWithoutOwnerInput } from 'src/api/properties/dto';

@InputType()
export class PropertyOwnerCreateInput extends EntityCreateInput {
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => PropertyCreateWithoutOwnerInput)
  property: PropertyCreateWithoutOwnerInput;
}
