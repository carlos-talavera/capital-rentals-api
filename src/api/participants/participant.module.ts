import { Module } from '@nestjs/common';
import { TransactionModule } from '../transactions/transaction.module';
import { ParticipantResolver } from './participant.resolver';
import { ParticipantService } from './participant.service';

@Module({
  imports: [TransactionModule],
  providers: [ParticipantService, ParticipantResolver],
})
export class ParticipantModule {}
