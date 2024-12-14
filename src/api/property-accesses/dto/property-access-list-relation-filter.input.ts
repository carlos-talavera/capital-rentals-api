import { PropertyAccessWhereInput } from '@/api/property-accesses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyAccessListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyAccessWhereInput)
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  every?: PropertyAccessWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyAccessWhereInput)
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  some?: PropertyAccessWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyAccessWhereInput)
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  none?: PropertyAccessWhereInput;
}
