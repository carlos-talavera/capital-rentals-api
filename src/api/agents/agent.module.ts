import { Module } from '@nestjs/common';
import { EntityModule } from '../entities/entity.module';
import { UserModule } from '../users/user.module';
import { AgentResolver } from './agent.resolver';
import { AgentService } from './agent.service';

@Module({
  imports: [UserModule, EntityModule],
  providers: [AgentService, AgentResolver],
  exports: [AgentService],
})
export class AgentModule {}
