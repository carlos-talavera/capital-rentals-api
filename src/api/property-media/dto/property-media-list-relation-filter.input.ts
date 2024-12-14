import { PropertyMediaWhereInput } from '@/api/property-media/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyMediaListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyMediaWhereInput)
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  every?: PropertyMediaWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyMediaWhereInput)
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  some?: PropertyMediaWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyMediaWhereInput)
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  none?: PropertyMediaWhereInput;
}
