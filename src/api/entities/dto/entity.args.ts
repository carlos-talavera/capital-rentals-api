import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class EntityArgs {
  @ValidateNested()
  @Type(() => EntityWhereUniqueInput)
  @Field(() => EntityWhereUniqueInput)
  where: EntityWhereUniqueInput;
}
