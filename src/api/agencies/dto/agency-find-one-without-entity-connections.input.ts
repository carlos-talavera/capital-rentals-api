import { Field, InputType } from '@nestjs/graphql';
import { AgencyWhereUniqueInput } from './agency-where-unique.input';

@InputType()
export class AgencyFindOneWithoutEntityConnectionsInput {
  @Field(() => AgencyWhereUniqueInput)
  connect: AgencyWhereUniqueInput;
}
