import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';
import { EntityUpdateInput } from 'src/api/entities/dto';
import { ProfessionUpdateOneRequiredWithoutEntitiesNestedInput } from 'src/api/professions/dto';

@InputType()
export class PropertyOwnerUpdateInput extends EntityUpdateInput {
  @IsOptional()
  @Field(() => ProfessionUpdateOneRequiredWithoutEntitiesNestedInput, {
    nullable: true,
  })
  profession?: ProfessionUpdateOneRequiredWithoutEntitiesNestedInput;
}
