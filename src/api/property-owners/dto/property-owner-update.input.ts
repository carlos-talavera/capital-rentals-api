import { EntityUpdateInput } from '@/api/entities/dto';
import { ProfessionUpdateOneRequiredWithoutEntitiesNestedInput } from '@/api/professions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyOwnerUpdateInput extends EntityUpdateInput {
  @IsOptional()
  @Field(() => ProfessionUpdateOneRequiredWithoutEntitiesNestedInput, {
    nullable: true,
  })
  profession?: ProfessionUpdateOneRequiredWithoutEntitiesNestedInput;
}
