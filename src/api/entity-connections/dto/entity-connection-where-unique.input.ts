import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class EntityConnectionWhereUniqueInput {
  @IsUUID()
  @Field(() => String)
  uuid: string;
}
