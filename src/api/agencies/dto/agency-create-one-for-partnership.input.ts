import { Field, InputType } from '@nestjs/graphql';
import { EntityWhereUniqueInput } from 'src/api/entities/dto';

@InputType()
export class AgencyCreateOneForPartnershipInput {
  @Field(() => EntityWhereUniqueInput)
  connect: EntityWhereUniqueInput;
}
