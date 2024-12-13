import { AgentResolver } from '@/api/agents/agent.resolver';
import { AgentService } from '@/api/agents/agent.service';
import { EntityModule } from '@/api/entities/entity.module';
import { UserModule } from '@/api/users/user.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [UserModule, EntityModule],
  providers: [AgentService, AgentResolver],
  exports: [AgentService],
})
export class AgentModule {}
