import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';
import { ProfessionOrderByInput, ProfessionWhereInput } from './';

@ArgsType()
export class ProfessionsArgs {
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => ProfessionOrderByInput)
  @Field(() => [ProfessionOrderByInput], { nullable: true })
  orderBy?: ProfessionOrderByInput[];

  @IsOptional()
  @ValidateNested()
  @Type(() => ProfessionWhereInput)
  @Field(() => ProfessionWhereInput, { nullable: true })
  where?: ProfessionWhereInput;
}
