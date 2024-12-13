import { PropertyMediaWhereInput } from '@/api/property-media/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyMediaListRelationFilter {
  @IsOptional()
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  every?: PropertyMediaWhereInput;

  @IsOptional()
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  some?: PropertyMediaWhereInput;

  @IsOptional()
  @Field(() => PropertyMediaWhereInput, { nullable: true })
  none?: PropertyMediaWhereInput;
}
