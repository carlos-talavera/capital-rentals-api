import { Field, InputType } from '@nestjs/graphql';
import { EntityCreateInput } from 'src/api/entities/dto';
import { LeadInterestCreateNestedOneWithoutLeadInput } from 'src/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';
import { UserCreateOneWithoutContactsInput } from 'src/api/users/dto';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @Field(() => UserCreateOneWithoutContactsInput)
  agent: UserCreateOneWithoutContactsInput;

  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => LeadInterestCreateNestedOneWithoutLeadInput)
  interests: LeadInterestCreateNestedOneWithoutLeadInput;
}
