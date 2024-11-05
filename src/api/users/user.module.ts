import { Module } from '@nestjs/common';
import { UserResolver } from './user.resolver';
import { UserService } from './user.service';

// @Module({
//   imports: [SharedModule],
//   providers: [UserService, UserResolver],
// })
@Module({
  imports: [],
  providers: [UserService, UserResolver],
})
export class UserModule {}
