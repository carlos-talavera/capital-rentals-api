import { Module } from '@nestjs/common';
import { EntityService } from '../entities/entity.service';
import { UserService } from '../users/user.service';
import { AgentResolver } from './agent.resolver';
import { AgentService } from './agent.service';

@Module({
  imports: [],
  providers: [AgentService, AgentResolver, UserService, EntityService],
  exports: [AgentService],
})
export class AgentModule {}
