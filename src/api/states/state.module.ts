import { Module } from '@nestjs/common';
import { StateFilterModule } from 'src/shared/modules';
import { StateResolver } from './state.resolver';
import { StateService } from './state.service';

@Module({
  imports: [StateFilterModule],
  providers: [StateService, StateResolver],
})
export class StateModule {}
