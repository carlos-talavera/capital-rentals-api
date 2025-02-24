import { UserResolver } from '@/api/users/user.resolver';
import { UserService } from '@/api/users/user.service';
import { UserValidator } from '@/api/users/user.validator';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [UserService, UserResolver, UserValidator],
  exports: [UserService, UserValidator],
})
export class UserModule {}
