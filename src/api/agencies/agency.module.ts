import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { UserService } from '../users/user.service';
import { AgencyResolver } from './agency.resolver';
import { AgencyService } from './agency.service';

@Module({
  imports: [],
  providers: [AgencyService, AgencyResolver, UserService, EntityService],
  exports: [AgencyService],
})
export class AgencyModule {}
