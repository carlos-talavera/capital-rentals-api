import { Module } from '@nestjs/common';
import { AgencyService } from '../agencies/agency.service';
import { AgentService } from '../agents/agent.service';
import { EntityService } from '../entities/entity.service';
import { PropertyOwnerService } from '../property-owners/property-owner.service';
import { UserService } from '../users/user.service';
import { PropertyResolver } from './property.resolver';
import { PropertyService } from './property.service';

@Module({
  imports: [],
  providers: [
    PropertyService,
    PropertyResolver,
    UserService,
    AgencyService,
    AgentService,
    EntityService,
    PropertyOwnerService,
  ],
})
export class PropertyModule {}
