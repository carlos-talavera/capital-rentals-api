import { Module } from '@nestjs/common';
import { StateResolver } from './state.resolver';
import { StateService } from './state.service';

@Module({
  imports: [],
  providers: [StateService, StateResolver],
})
export class StateModule {}
