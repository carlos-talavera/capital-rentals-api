import { EntityCreateInput } from '@/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { PropertyCreateWithoutOwnerInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyOwnerCreateInput extends EntityCreateInput {
  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutEntitiesInput)
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @ValidateNested()
  @Type(() => PropertyCreateWithoutOwnerInput)
  @Field(() => PropertyCreateWithoutOwnerInput)
  property: PropertyCreateWithoutOwnerInput;
}
