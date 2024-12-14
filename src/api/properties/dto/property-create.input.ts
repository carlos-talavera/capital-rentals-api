import { EntityCreateOneWithoutPropertiesInput } from '@/api/entities/dto';
import { PropertyCreateWithoutOwnerInput } from '@/api/properties/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyCreateInput extends PropertyCreateWithoutOwnerInput {
  @ValidateNested()
  @Type(() => EntityCreateOneWithoutPropertiesInput)
  @Field(() => EntityCreateOneWithoutPropertiesInput)
  owner: EntityCreateOneWithoutPropertiesInput;
}
