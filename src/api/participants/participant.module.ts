import { ParticipantResolver } from '@/api/participants/participant.resolver';
import { ParticipantService } from '@/api/participants/participant.service';
import { ParticipantValidator } from '@/api/participants/participant.validator';
import { TransactionModule } from '@/api/transactions/transaction.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [TransactionModule],
  providers: [ParticipantService, ParticipantResolver, ParticipantValidator],
})
export class ParticipantModule {}
