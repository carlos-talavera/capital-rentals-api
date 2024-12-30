import { EntityCreateInput } from '@/api/entities/dto';
import { ProfessionCreateOneWithoutPropertyOwnersInput } from '@/api/professions/dto';
import { PropertyCreateWithoutOwnerInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyOwnerCreateInput extends EntityCreateInput {
  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutPropertyOwnersInput)
  @Field(() => ProfessionCreateOneWithoutPropertyOwnersInput)
  profession: ProfessionCreateOneWithoutPropertyOwnersInput;

  @ValidateNested()
  @Type(() => PropertyCreateWithoutOwnerInput)
  @Field(() => PropertyCreateWithoutOwnerInput)
  property: PropertyCreateWithoutOwnerInput;
}
