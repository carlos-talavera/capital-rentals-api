import { ProfessionResolver } from '@/api/professions/profession.resolver';
import { ProfessionService } from '@/api/professions/profession.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [ProfessionService, ProfessionResolver],
})
export class ProfessionModule {}
