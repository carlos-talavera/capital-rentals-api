import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { LeadInterestCreateNestedOneWithoutLeadInput } from 'src/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';
import { UserCreateNestedOneWithoutContactsInput } from 'src/api/users/dto';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @Field(() => UserCreateNestedOneWithoutContactsInput)
  agent: UserCreateNestedOneWithoutContactsInput;

  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => LeadInterestCreateNestedOneWithoutLeadInput)
  interests: LeadInterestCreateNestedOneWithoutLeadInput;
}
