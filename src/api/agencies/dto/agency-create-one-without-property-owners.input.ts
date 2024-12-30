import { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class AgencyCreateOneWithoutPropertyOwnersInput {
  @ValidateNested()
  @Type(() => AgencyWhereUniqueInput)
  @Field(() => AgencyWhereUniqueInput)
  connect: AgencyWhereUniqueInput;
}
