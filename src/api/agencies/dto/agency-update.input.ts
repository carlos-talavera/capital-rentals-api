import { InputType } from '@nestjs/graphql';
import { UserUpdateInput } from 'src/api/users/dto';

@InputType()
export class AgencyUpdateInput extends UserUpdateInput {}
