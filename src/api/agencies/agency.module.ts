import { EntityModule } from '@/api/entities/entity.module';
import { UserModule } from '@/api/users/user.module';
import { Module } from '@nestjs/common';
import { AgencyResolver } from './agency.resolver';
import { AgencyService } from './agency.service';
import { AgencyValidator } from './agency.validator';

@Module({
  imports: [UserModule, EntityModule],
  providers: [AgencyService, AgencyResolver, AgencyValidator],
  exports: [AgencyService],
})
export class AgencyModule {}
