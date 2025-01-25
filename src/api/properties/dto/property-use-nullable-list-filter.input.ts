import { Field, InputType } from '@nestjs/graphql';
import { PropertyUse } from '@prisma/client';
import { IsOptional } from 'class-validator';

@InputType()
export class PropertyUseNullableListFilter {
  @IsOptional()
  @Field(() => [PropertyUse], { nullable: true })
  equals?: PropertyUse[];

  @IsOptional()
  @Field(() => PropertyUse, { nullable: true })
  has?: PropertyUse;

  @IsOptional()
  @Field(() => [PropertyUse], { nullable: true })
  hasEvery?: PropertyUse[];

  @IsOptional()
  @Field(() => [PropertyUse], { nullable: true })
  hasSome?: PropertyUse[];

  @IsOptional()
  @Field(() => Boolean, { nullable: true })
  isEmpty?: boolean;
}
