import { AgencyWhereUniqueInput } from '@/api/agencies/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@ArgsType()
export class AgencyArgs {
  @ValidateNested()
  @Type(() => AgencyWhereUniqueInput)
  @Field(() => AgencyWhereUniqueInput)
  where: AgencyWhereUniqueInput;
}
