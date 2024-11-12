import { Field, InputType } from '@nestjs/graphql';
import {
  IsEmail,
  IsLowercase,
  IsNotEmpty,
  IsString,
  Length,
  MaxLength,
} from 'class-validator';
import { LeadInterestCreateNestedOneWithoutLeadInput } from 'src/api/lead-interests/dto';
import { ProfessionCreateOneWithoutEntitiesInput } from 'src/api/professions/dto';
import { UserCreateOneWithoutContactsInput } from 'src/api/users/dto';

@InputType()
export class LeadCreateInput {
  @Field(() => UserCreateOneWithoutContactsInput)
  agent: UserCreateOneWithoutContactsInput;

  @Field(() => ProfessionCreateOneWithoutEntitiesInput)
  profession: ProfessionCreateOneWithoutEntitiesInput;

  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String)
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @Length(1, 30)
  @Field(() => String)
  lastName: string;

  @IsEmail()
  @IsLowercase()
  @MaxLength(255)
  @Field(() => String)
  email: string;

  @IsString()
  @IsNotEmpty()
  @Length(8)
  @Field(() => String)
  phone: string;

  @Field(() => LeadInterestCreateNestedOneWithoutLeadInput)
  interests: LeadInterestCreateNestedOneWithoutLeadInput;
}
