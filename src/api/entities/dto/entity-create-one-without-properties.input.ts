import { EntityWhereUniqueInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class EntityCreateOneWithoutPropertiesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
