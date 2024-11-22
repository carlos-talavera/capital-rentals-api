import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateNestedOneWithoutConnectionsInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateInput {
  @Field(() => EntityCreateNestedOneWithoutConnectionsInput)
  entity: EntityCreateNestedOneWithoutConnectionsInput;
}
