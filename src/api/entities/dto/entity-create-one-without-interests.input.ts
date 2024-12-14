import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class EntityCreateOneWithoutInterestsInput {
  @ValidateNested()
  @Type(() => EntityWhereUniqueInput)
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
