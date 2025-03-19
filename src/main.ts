import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { graphqlUploadExpress } from 'graphql-upload-ts';
import { SuperTokensExceptionFilter } from 'supertokens-nestjs';
import supertokens from 'supertokens-node';
import { AppModule } from './app.module';
import { ConfigService } from './shared/modules';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get<ConfigService>(ConfigService);

  const PORT = config.get('PORT') as number;

  app.useGlobalPipes(new ValidationPipe());

  app.use(
    graphqlUploadExpress({ maxFileSize: 1024 * 1024 * 10, maxFiles: 10 }),
  );

  app.enableCors({
    origin: [config.get('FRONTEND_DOMAIN')],
    allowedHeaders: [
      'content-type',
      'apollo-require-preflight',
      ...supertokens.getAllCORSHeaders(),
    ],
    credentials: true,
  });

  app.useGlobalFilters(new SuperTokensExceptionFilter());

  await app.listen(PORT);
}
bootstrap();
