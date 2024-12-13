import { StateResolver } from '@/api/states/state.resolver';
import { StateService } from '@/api/states/state.service';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  providers: [StateService, StateResolver],
})
export class StateModule {}
