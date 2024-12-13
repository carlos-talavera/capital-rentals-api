import { EntityCreateInput } from '@/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @Field(() => LeadInterestCreateWithoutLeadInput)
  interests: LeadInterestCreateWithoutLeadInput;
}
