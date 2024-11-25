import { Module } from '@nestjs/common';

import { UserFilterService } from './user-filter.service';

@Module({
  providers: [UserFilterService],
  exports: [UserFilterService],
})
export class UserFilterModule {}
