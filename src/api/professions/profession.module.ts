import { Module } from '@nestjs/common';
import { ProfessionFilterModule } from 'src/shared/modules';
import { ProfessionResolver } from './profession.resolver';
import { ProfessionService } from './profession.service';

@Module({
  imports: [ProfessionFilterModule],
  providers: [ProfessionService, ProfessionResolver],
})
export class ProfessionModule {}
