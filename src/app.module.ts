import { ConfigModule, FileModule, GraphqlModule } from '@/shared/modules';
import { Module } from '@nestjs/common';

@Module({
  imports: [ConfigModule, GraphqlModule, FileModule],
})
export class AppModule {}
