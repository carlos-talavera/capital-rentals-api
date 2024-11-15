import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { EntityUpdateInput } from 'src/api/entities/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';

@InputType()
export class LeadUpdateInput extends EntityUpdateInput {
  @IsOptional()
  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;
}
