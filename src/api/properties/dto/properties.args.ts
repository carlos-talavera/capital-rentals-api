import { ArgsType, Field, Int } from '@nestjs/graphql';
import { IsOptional, Max, Min } from 'class-validator';
import {
  PropertyOrderByInput,
  PropertyWhereInput,
  PropertyWhereUniqueInput,
} from './';

@ArgsType()
export class PropertiesArgs {
  @Field(() => Int)
  @Min(0)
  skip?: number;

  @Field(() => Int)
  @Min(1)
  @Max(50)
  take?: number;

  @IsOptional()
  @Field(() => PropertyWhereUniqueInput, { nullable: true })
  cursor?: PropertyWhereUniqueInput;

  @IsOptional()
  @Field(() => PropertyOrderByInput, { nullable: true })
  orderBy?: PropertyOrderByInput;

  @IsOptional()
  @Field(() => PropertyWhereInput, { nullable: true })
  where?: PropertyWhereInput;
}
