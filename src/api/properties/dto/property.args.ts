import { PropertyWhereUniqueInput } from '@/api/properties/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class PropertyArgs {
  @ValidateNested()
  @Type(() => PropertyWhereUniqueInput)
  @Field(() => PropertyWhereUniqueInput)
  where: PropertyWhereUniqueInput;
}
