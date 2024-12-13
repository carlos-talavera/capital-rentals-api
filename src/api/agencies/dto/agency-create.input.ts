import { EntityCreateInput } from '@/api/entities/dto';
import { UserCreateInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class AgencyCreateInput extends UserCreateInput {
  @Field(() => EntityCreateInput)
  agencyEntity: EntityCreateInput;
}
