import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { ProfessionOrderByInput, ProfessionWhereInput } from './';

@ArgsType()
export class ProfessionsArgs {
  @IsOptional()
  @Field(() => ProfessionOrderByInput, { nullable: true })
  orderBy?: ProfessionOrderByInput;

  @IsOptional()
  @Field(() => ProfessionWhereInput, { nullable: true })
  where?: ProfessionWhereInput;
}
