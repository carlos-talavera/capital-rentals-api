import { Field, InputType } from '@nestjs/graphql';
import { PropertyPurpose } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyPurposeNullableListFilter {
  @IsOptional()
  @Field(() => [PropertyPurpose], { nullable: true })
  equals?: PropertyPurpose[];

  @IsOptional()
  @Field(() => PropertyPurpose, { nullable: true })
  has?: PropertyPurpose;

  @IsOptional()
  @Field(() => [PropertyPurpose], { nullable: true })
  hasEvery?: PropertyPurpose[];

  @IsOptional()
  @Field(() => [PropertyPurpose], { nullable: true })
  hasSome?: PropertyPurpose[];

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  isEmpty?: boolean;
}
