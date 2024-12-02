import { Module } from '@nestjs/common';
import { EntityModule } from '../entities/entity.module';
import { UserModule } from '../users/user.module';
import { AgencyResolver } from './agency.resolver';
import { AgencyService } from './agency.service';

@Module({
  imports: [UserModule, EntityModule],
  providers: [AgencyService, AgencyResolver],
  exports: [AgencyService],
})
export class AgencyModule {}
