import { Module } from '@nestjs/common';
import { PropertyService } from '../properties/property.service';
import { TransactionService } from '../transactions/transaction.service';
import { ParticipantResolver } from './participant.resolver';
import { ParticipantService } from './participant.service';

@Module({
  imports: [],
  providers: [
    ParticipantService,
    ParticipantResolver,
    TransactionService,
    PropertyService,
  ],
})
export class ParticipantModule {}
