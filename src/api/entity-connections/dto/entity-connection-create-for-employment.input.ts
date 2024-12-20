import { EntityCreateOneForEmploymentInput } from '@/api/entities/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';

@InputType()
export class EntityConnectionCreateForEmploymentInput {
  @ValidateNested()
  @Type(() => EntityCreateOneForEmploymentInput)
  @Field(() => EntityCreateOneForEmploymentInput)
  entity: EntityCreateOneForEmploymentInput;
}
