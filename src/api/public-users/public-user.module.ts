import { PublicUserResolver } from '@/api/public-users/public-user.resolver';
import { PublicUserService } from '@/api/public-users/public-user.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [PublicUserService, PublicUserResolver],
  exports: [PublicUserService],
})
export class PublicUserModule {}
