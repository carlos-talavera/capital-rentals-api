import { Module } from '@nestjs/common';
import { ConfigModule, FileModule, GraphqlModule } from './shared/modules';

@Module({
  imports: [ConfigModule, GraphqlModule, FileModule],
})
export class AppModule {}
