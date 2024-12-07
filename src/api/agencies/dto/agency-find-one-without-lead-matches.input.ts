import { Field, InputType } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';

@InputType()
export class AgencyFindOneWithoutLeadMatchesInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
