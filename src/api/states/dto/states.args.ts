import { StateOrderByInput, StateWhereInput } from '@/api/states/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@ArgsType()
export class StatesArgs {
  @IsOptional()
  @Field(() => StateOrderByInput, { nullable: true })
  orderBy?: StateOrderByInput;

  @IsOptional()
  @Field(() => StateWhereInput, { nullable: true })
  where?: StateWhereInput;
}
