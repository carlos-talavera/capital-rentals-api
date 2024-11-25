import { Module } from '@nestjs/common';
import {
  ParticipantFilterModule,
  TransactionFilterModule,
} from 'src/shared/modules';
import { ParticipantResolver } from './participant.resolver';
import { ParticipantService } from './participant.service';

@Module({
  imports: [ParticipantFilterModule, TransactionFilterModule],
  providers: [ParticipantService, ParticipantResolver],
})
export class ParticipantModule {}
