import { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class AgencyCreateOneForEmploymentInput {
  @Field(() => AgencyWhereUniqueInput)
  connect: AgencyWhereUniqueInput;
}
