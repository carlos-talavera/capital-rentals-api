import { PropertyFolioWhereInput } from '@/api/property-folios/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class PropertyFolioListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyFolioWhereInput)
  @Field(() => PropertyFolioWhereInput, { nullable: true })
  every?: PropertyFolioWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyFolioWhereInput)
  @Field(() => PropertyFolioWhereInput, { nullable: true })
  some?: PropertyFolioWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => PropertyFolioWhereInput)
  @Field(() => PropertyFolioWhereInput, { nullable: true })
  none?: PropertyFolioWhereInput;
}
