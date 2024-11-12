import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class EntityWhereUniqueInput {
  @IsUUID()
  @Field(() => String)
  uuid: string;
}
