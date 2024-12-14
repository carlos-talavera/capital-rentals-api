import { EntityCreateInput } from '@/api/entities/dto';
import { LeadInterestCreateWithoutLeadInput } from '@/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class LeadCreateInput extends EntityCreateInput {
  @ValidateNested()
  @Type(() => ProfessionCreateOneWithoutEntitiesInput)
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @ValidateNested()
  @Type(() => LeadInterestCreateWithoutLeadInput)
  @Field(() => LeadInterestCreateWithoutLeadInput)
  interests: LeadInterestCreateWithoutLeadInput;
}
