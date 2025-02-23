import { TransactionWhereInput } from '@/api/transactions/dto';
import { Field, InputType } from '@nestjs/graphql';
import { Type } from 'class-transformer';
import { IsOptional, ValidateNested } from 'class-validator';

@InputType()
export class TransactionListRelationFilter {
  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereInput)
  @Field(() => TransactionWhereInput, { nullable: true })
  every?: TransactionWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereInput)
  @Field(() => TransactionWhereInput, { nullable: true })
  some?: TransactionWhereInput;

  @IsOptional()
  @ValidateNested()
  @Type(() => TransactionWhereInput)
  @Field(() => TransactionWhereInput, { nullable: true })
  none?: TransactionWhereInput;
}
