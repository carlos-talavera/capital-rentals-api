import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import * as graphqlUploadExpress from 'graphql-upload/graphqlUploadExpress.js';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.use(
    graphqlUploadExpress({ maxFileSize: 1024 * 1024 * 10, maxFiles: 10 }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
