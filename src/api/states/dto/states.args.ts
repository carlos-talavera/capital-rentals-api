import { StateOrderByInput, StateWhereInput } from '@/api/states/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@ArgsType()
export class StatesArgs {
  @ValidateNested()
  @Type(() => StateWhereInput)
  @Field(() => StateWhereInput)
  where: StateWhereInput;

  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => StateOrderByInput)
  @Field(() => [StateOrderByInput], { nullable: true })
  orderBy?: StateOrderByInput[];
}
