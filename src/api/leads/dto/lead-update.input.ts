import { EntityUpdateInput } from '@/api/entities/dto';
import { LeadInterestUpdateInput } from '@/api/lead-interests/dto';
import { ProfessionUpdateOneWithoutEntitiesInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class LeadUpdateInput extends EntityUpdateInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => ProfessionUpdateOneWithoutEntitiesInput)
  @Field(() => ProfessionUpdateOneWithoutEntitiesInput, {
    nullable: true,
  })
  profession?: ProfessionUpdateOneWithoutEntitiesInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => LeadInterestUpdateInput)
  @Field(() => LeadInterestUpdateInput, { nullable: true })
  interests?: LeadInterestUpdateInput;
}
