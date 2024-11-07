import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { StateOrderByInput, StateWhereInput } from './';

@ArgsType()
export class StatesArgs {
  @Field(() => StateWhereInput)
  where: StateWhereInput; // Mandatory because only states of a specific country must be returned

  @IsOptional()
  @Field(() => StateOrderByInput, { nullable: true })
  orderBy?: StateOrderByInput;
}
