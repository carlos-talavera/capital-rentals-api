import { PropertyAccessWhereInput } from '@/api/property-accesses/dto';
import { Field, InputType } from '@nestjs/graphql';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyAccessListRelationFilter {
  @IsOptional()
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  every?: PropertyAccessWhereInput;

  @IsOptional()
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  some?: PropertyAccessWhereInput;

  @IsOptional()
  @Field(() => PropertyAccessWhereInput, { nullable: true })
  none?: PropertyAccessWhereInput;
}
