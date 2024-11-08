import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { StateOrderByInput, StateWhereInput } from './';

@ArgsType()
export class StatesArgs {
  @IsOptional()
  @Field(() => StateOrderByInput, { nullable: true })
  orderBy?: StateOrderByInput;

  @IsOptional()
  @Field(() => StateWhereInput, { nullable: true })
  where?: StateWhereInput;
}
