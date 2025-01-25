import { Field, InputType } from '@nestjs/graphql';
import { IsUUID } from 'class-validator';

@InputType()
export class PropertyFolioWhereUniqueInput {
  @IsUUID()
  @Field(() => String)
  uuid: string;
}
