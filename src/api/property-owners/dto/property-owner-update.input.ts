import { EntityUpdateInput } from '@/api/entities/dto';
import { ProfessionUpdateOneRequiredWithoutEntitiesNestedInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyOwnerUpdateInput extends EntityUpdateInput {
  @IsOptional()
  @ValidateNested()
  @Type(() => ProfessionUpdateOneRequiredWithoutEntitiesNestedInput)
  @Field(() => ProfessionUpdateOneRequiredWithoutEntitiesNestedInput, {
    nullable: true,
  })
  profession?: ProfessionUpdateOneRequiredWithoutEntitiesNestedInput;
}
