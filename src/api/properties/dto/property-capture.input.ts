import { BasePropertyCreateInput } from '@/api/properties/dto';
import { PropertyOwnerCreateOneWithoutPropertiesInput } from '@/api/property-owners/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class PropertyCaptureInput extends BasePropertyCreateInput {
  @ValidateNested()
  @Type(() => PropertyOwnerCreateOneWithoutPropertiesInput)
  @Field(() => PropertyOwnerCreateOneWithoutPropertiesInput)
  owner: PropertyOwnerCreateOneWithoutPropertiesInput;
}
