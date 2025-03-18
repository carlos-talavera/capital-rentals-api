import {
  AuthModule,
  ConfigModule,
  FileModule,
  GraphqlModule,
  PrismaModule,
} from '@/shared/modules';
import { Module } from '@nestjs/common';

@Module({
  imports: [AuthModule, ConfigModule, PrismaModule, GraphqlModule, FileModule],
})
export class AppModule {}
