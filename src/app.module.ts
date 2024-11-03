import { Module } from '@nestjs/common';
import { ConfigModule, GraphqlModule } from './shared/modules';

@Module({
  imports: [ConfigModule, GraphqlModule],
})
export class AppModule {}
