import { Module } from '@nestjs/common';
import { ParticipantResolver } from './participant.resolver';
import { ParticipantService } from './participant.service';

@Module({
  imports: [],
  providers: [ParticipantService, ParticipantResolver],
})
export class ParticipantModule {}
