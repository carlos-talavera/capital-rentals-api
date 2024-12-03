import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateOneWithoutConnectionsInput } from 'src/api/entities/dto';

@InputType()
export class EntityConnectionCreateInput {
  @Field(() => EntityCreateOneWithoutConnectionsInput)
  entity: EntityCreateOneWithoutConnectionsInput;
}
