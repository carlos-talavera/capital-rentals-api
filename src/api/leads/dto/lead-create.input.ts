import { Field, InputType } from '@nestjs/graphql';
import {
  EntityCreateInput,
  EntityCreateNestedOneWithoutConnectionOfInput,
} from 'src/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from 'src/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @Field(() => EntityCreateNestedOneWithoutConnectionOfInput)
  agent: EntityCreateNestedOneWithoutConnectionOfInput;

  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => LeadInterestCreateWithoutLeadInput)
  interests: LeadInterestCreateWithoutLeadInput;
}
