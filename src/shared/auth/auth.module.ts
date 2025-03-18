import { AgentModule } from '@/api';
import { AgentService } from '@/api/agents/agent.service';
import { EntityService } from '@/api/entities/entity.service';
import { UserValidator } from '@/api/users/user.validator';
import { AuthController } from '@/shared/auth/auth.controller';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { AuthMiddleware } from '@/shared/auth/auth.middleware';
import { ConfigService } from '@/shared/modules';
import { Global, MiddlewareConsumer, Module } from '@nestjs/common';
import { SuperTokensModule } from 'supertokens-nestjs';
import EmailPassword from 'supertokens-node/recipe/emailpassword';
import Session, { VerifySessionOptions } from 'supertokens-node/recipe/session';
import UserMetadata from 'supertokens-node/recipe/usermetadata';

@Global()
@Module({
  imports: [
    AgentModule,
    SuperTokensModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        framework: 'express',
        supertokens: {
          connectionURI: configService.get('SUPERTOKENS_CONNECTION_URI'),
          apiKey: configService.get('SUPERTOKENS_API_KEY'),
        },
        appInfo: {
          appName: configService.get('SUPERTOKENS_APP_NAME'),
          apiDomain: configService.get('BACKEND_DOMAIN'),
          websiteDomain: configService.get('FRONTEND_DOMAIN'),
        },
        recipeList: [
          EmailPassword.init(),
          Session.init({
            getTokenTransferMethod: () => 'cookie',
          }),
          UserMetadata.init(),
        ],
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    {
      provide: AuthGuard,
      useFactory: () => {
        const options: VerifySessionOptions = {};
        return new AuthGuard(options);
      },
    },
    UserValidator,
    EntityService,
    AgentService,
  ],
  exports: [AuthGuard],
})
export class AuthModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes('*');
  }
}
