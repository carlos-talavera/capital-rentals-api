import { UserResolver } from '@/api/users/user.resolver';
import { UserService } from '@/api/users/user.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [UserService, UserResolver],
  exports: [UserService],
})
export class UserModule {}
