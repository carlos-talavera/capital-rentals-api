import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { UserCreateInput } from 'src/api/users/dto';

@InputType()
export class AgencyCreateInput extends UserCreateInput {
  @Field(() => EntityCreateInput)
  agencyEntity: EntityCreateInput;
}
