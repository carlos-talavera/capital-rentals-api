import { EntityConnectionWhereUniqueInput } from '@/api/entity-connections/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class EntityConnectionArgs {
  @ValidateNested()
  @Type(() => EntityConnectionWhereUniqueInput)
  @Field(() => EntityConnectionWhereUniqueInput)
  where: EntityConnectionWhereUniqueInput;
}
