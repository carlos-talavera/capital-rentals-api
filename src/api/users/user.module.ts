import { Module } from '@nestjs/common';
import { UserFilterModule } from 'src/shared/modules';
import { UserResolver } from './user.resolver';
import { UserService } from './user.service';

@Module({
  imports: [UserFilterModule],
  providers: [UserService, UserResolver],
})
export class UserModule {}
