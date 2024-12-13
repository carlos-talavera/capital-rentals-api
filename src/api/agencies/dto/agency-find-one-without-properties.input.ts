import { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { Field, InputType } from '@nestjs/graphql';

@InputType()
export class AgencyFindOneWithoutPropertiesInput {
  @Field(() => AgencyWhereUniqueInput)
  connect: AgencyWhereUniqueInput;
}
