import { AgencyEntityCreateInput } from '@/api/agencies/dto';
import { UserCreateInput } from '@/api/users/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class AgencyCreateInput extends UserCreateInput {
  @ValidateNested()
  @Type(() => AgencyEntityCreateInput)
  @Field(() => AgencyEntityCreateInput)
  agencyEntity: AgencyEntityCreateInput;
}
