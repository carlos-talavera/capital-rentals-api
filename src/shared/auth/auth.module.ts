import { AgentModule } from '@/api';
import { AgentService } from '@/api/agents/agent.service';
import { EntityService } from '@/api/entities/entity.service';
import { UserQuery } from '@/api/users/user.query';
import { UserValidator } from '@/api/users/user.validator';
import { AuthController } from '@/shared/auth/auth.controller';
import { AuthGuard } from '@/shared/auth/auth.guard';
import { AuthMiddleware } from '@/shared/auth/auth.middleware';
import { ConfigService, PrismaService } from '@/shared/modules';
import { Global, MiddlewareConsumer, Module } from '@nestjs/common';
import { SuperTokensModule } from 'supertokens-nestjs';
import EmailPassword from 'supertokens-node/recipe/emailpassword';
import Session, { VerifySessionOptions } from 'supertokens-node/recipe/session';
import UserMetadata, {
  updateUserMetadata,
} from 'supertokens-node/recipe/usermetadata';
import { JSONValue } from 'supertokens-node/types';

@Global()
@Module({
  imports: [
    AgentModule,
    SuperTokensModule.forRootAsync({
      useFactory: (
        configService: ConfigService,
        prismaService: PrismaService,
      ) => ({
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
          EmailPassword.init({
            override: {
              functions: (originalImplementation) => {
                return {
                  ...originalImplementation,
                  signIn: async function (input) {
                    const response = await originalImplementation.signIn(input);

                    if (
                      response.status === 'OK' &&
                      response.user.loginMethods.length === 1 &&
                      input.session === undefined
                    ) {
                      await prismaService.$transaction(async (prisma) => {
                        const query = new UserQuery(
                          ['uuid'],
                          { email: input.email },
                          null,
                        );

                        query.selectEntity([
                          'uuid',
                          'firstName',
                          'lastName',
                          'avatar',
                        ]);

                        const user = await prisma.user.findFirst(query.build());

                        await updateUserMetadata(response.user.id, {
                          uuid: user.uuid,
                          email: input.email,
                          entity: user.entity as any as JSONValue,
                        });
                      });
                    }
                    return response;
                  },
                };
              },
            },
          }),
          Session.init({
            getTokenTransferMethod: () => 'cookie',
          }),
          UserMetadata.init(),
        ],
      }),
      inject: [ConfigService, PrismaService],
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
