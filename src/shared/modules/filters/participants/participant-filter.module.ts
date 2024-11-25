import { Module } from '@nestjs/common';

import { ParticipantFilterService } from './participant-filter.service';

@Module({
  providers: [ParticipantFilterService],
  exports: [ParticipantFilterService],
})
export class ParticipantFilterModule {}
