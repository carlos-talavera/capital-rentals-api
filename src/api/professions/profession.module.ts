import { Module } from '@nestjs/common';
import { ProfessionResolver } from './profession.resolver';
import { ProfessionService } from './profession.service';

@Module({
  imports: [],
  providers: [ProfessionService, ProfessionResolver],
})
export class ProfessionModule {}
