import { StateOrderByInput, StateWhereInput } from '@/api/states/dto';
import { ArgsType, Field } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@ArgsType()
export class StatesArgs {
  @IsOptional()
  @ValidateNested()
  @Type(() => StateOrderByInput)
  @Field(() => StateOrderByInput, { nullable: true })
  orderBy?: StateOrderByInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => StateWhereInput)
  @Field(() => StateWhereInput, { nullable: true })
  where?: StateWhereInput;
}
